import { create } from "zustand";
import type { Snapshot, TurnPhase } from "../types";
import type { Socket } from "socket.io-client";

type ResumeResponse = {
  sessionCode: string;
} | null


type GameSlice = {
  phase: TurnPhase;
  theme?: { id: string; left: string; right: string };
  giverId?: string;
  orderIndex?: number;
  secret?: number;         // só no cliente do doador
  hint?: string;

  // locais do cliente:
  myGuess: number;
  mySubmitted: boolean;
  progress: { count: number; total: number };

  // ações:
  startGame: () => void;            // host
  requestSecret: () => void;        // doador
  submitHint: (text: string) => void;// doador
  setMyGuess: (v: number) => void;   // todos (quando permitido)
  submitGuess: () => void;          // não doador
  forceReveal: () => void;          // host
  nextTurn: () => void;             // host
};

type State = {
  socket?: Socket;
  snapshot?: Snapshot;
  playerId?: string;
  resumeToken?: string;
  roomCode?: string;
  playerName: string;
  isConnected: boolean;
  setPlayerName: (n: string) => void;

  connect: (s: Socket) => void;
  createRoom: () => Promise<void>;
  joinRoom: (code: string) => Promise<void>;
  resume: () => Promise<ResumeResponse>;
  rename: (name: string) => void;
  leave: () => void;
  clearSession: () => void;
} & GameSlice;

export const useGameStore = create<State>((set, get) => ({
  playerName: localStorage.getItem("playerName") ?? "",
  isConnected: false,

  // Estado do jogo
  phase: "WAITING_HINT",
  myGuess: 50,
  mySubmitted: false,
  progress: { count: 0, total: 0 },

  setPlayerName: (n) => { localStorage.setItem("playerName", n); set({ playerName: n }); },

  connect: (socket) => {
    const { socket: existingSocket } = get();

    // Se já temos um socket conectado, não conectar novamente
    if (existingSocket && existingSocket.connected) {
      return;
    }

    // Se temos um socket existente mas desconectado, desconectar primeiro
    if (existingSocket) {
      existingSocket.disconnect();
    }

    set({ socket, isConnected: false });

    // Configurar listeners do socket
    socket.on("connect", () => {
      set({ isConnected: true });
    });

    socket.on("disconnect", () => {
      set({ isConnected: false });
    });

    socket.on("room:snapshot", (snap: Snapshot) => {
      console.log("🏠 room:snapshot recebido:", snap);
      set({
        snapshot: snap,
        roomCode: snap.code,
      })
      if (snap.game) {
        set({
          giverId: snap.game.turn.giverId,
          theme: snap.game.turn.theme,
          phase: snap.game.turn.phase,
          secret: snap.game.turn.secret,
          hint: snap.game.turn.hint,
        });
        const playerId = get().playerId;
        if (playerId) {
          set({
            myGuess: snap.game.turn.guesses[playerId]?.value || 50,
            mySubmitted: snap.game.turn.guesses[playerId]?.submittedAt !== undefined,
            progress: { count: Object.keys(snap.game.turn.guesses).length || 0, total: snap.players.length - 1 || 0 }
          })

        }
      }
    });

    // Listener para quando o jogo começa
    socket.on("game:started", (data: any) => {
      console.log("🎮 game:started recebido:", data);
      // O jogo começou, mas ainda não temos dados do turno
    });

    // Novos listeners do jogo
    socket.on("turn:started", (data: { theme: any; giverId: string; orderIndex: number }) => {
      console.log("🎮 turn:started recebido:", data);
      set({
        phase: "WAITING_HINT",
        theme: data.theme,
        giverId: data.giverId,
        orderIndex: data.orderIndex,
        mySubmitted: false,
        secret: undefined,
        hint: undefined,
        myGuess: 50, // Mantém último valor se quiser
        progress: { count: 0, total: 0 }
      });
    });

    socket.on("turn:secret", (data: { secret: number }) => {
      console.log("🔐 turn:secret recebido:", data);
      set({ secret: data.secret });
    });

    socket.on("hint:posted", (data: { text: string }) => {
      console.log("💡 hint:posted recebido:", data);
      set({ hint: data.text, phase: "COLLECTING_GUESSES" });
    });

    socket.on("turn:phase", (data: { phase: TurnPhase }) => {
      console.log("🔄 turn:phase recebido:", data);
      set({ phase: data.phase });
    });

    socket.on("guess:progress", (data: { count: number; total: number }) => {
      console.log("📊 guess:progress recebido:", data);
      set({ progress: data });
    });

    socket.on("turn:revealed", (data: { target: number }) => {
      console.log("🎯 turn:revealed recebido:", data);
      set({ phase: "REVEALING", secret: data.target });
    });

    socket.on("score:update", (data: { playerId: string; scoreDelta: number }) => {
      console.log("🏆 score:update recebido:", data);
      const { snapshot } = get();
      if (snapshot) {
        const updatedPlayers = snapshot.players.map(player =>
          player.id === data.playerId
            ? { ...player, score: (player.score || 0) + data.scoreDelta }
            : player
        );
        set({ snapshot: { ...snapshot, players: updatedPlayers } });
      }
    });
  },

  async createRoom() {
    const { socket, playerName } = get(); if (!socket) return;
    await new Promise<void>((res) => {
      socket.emit("room:create", { name: playerName }, (resp: any) => {
        if (resp?.error) return alert(resp.error);
        set({ playerId: resp.playerId, resumeToken: resp.resumeToken, snapshot: resp.snapshot, roomCode: resp.snapshot.code });
        localStorage.setItem("resumeToken", resp.resumeToken);
        localStorage.setItem("roomCode", resp.snapshot.code);
        res();
      });
    });
  },

  async joinRoom(code: string) {
    const { socket, playerName } = get(); if (!socket) return;
    await new Promise<void>((res) => {
      socket.emit("room:join", { code, name: playerName }, (resp: any) => {
        if (resp?.error) return alert(resp.error);
        set({ playerId: resp.playerId, resumeToken: resp.resumeToken, snapshot: resp.snapshot, roomCode: resp.snapshot.code });
        localStorage.setItem("resumeToken", resp.resumeToken);
        localStorage.setItem("roomCode", resp.snapshot.code);
        res();
      });
    });
  },

  async resume() {
    const { socket } = get(); if (!socket) return null;
    const resumeToken = localStorage.getItem("resumeToken");
    const code = localStorage.getItem("roomCode");
    console.log('Tentando resumir sessão - resumeToken:', resumeToken, 'code:', code);
    if (!resumeToken || !code) return null;
    return await new Promise<ResumeResponse>((res) => {
      socket.emit("room:resume", { code, resumeToken }, (resp: any) => {
        console.log('Resposta do resume:', resp);
        if (resp?.error) {
          console.log('Erro no resume:', resp.error);
          return res(null);
        }
        set({ playerId: resp.playerId, snapshot: resp.snapshot, roomCode: resp.code, resumeToken });
        console.log('Sessão resumida com sucesso - snapshot:', resp.snapshot);
        res({ sessionCode: resp.code });
      });
    });
  },

  rename(name) {
    const { socket } = get(); localStorage.setItem("playerName", name);
    socket?.emit("room:rename", { name });
    set({ playerName: name });
  },

  leave() {
    const { socket } = get();
    socket?.emit("room:leave");
    localStorage.removeItem("roomCode");
    // Mantém resumeToken para voltar se quiser
    set({ snapshot: undefined, roomCode: undefined });
  },

  clearSession() {
    const { socket } = get();
    socket?.emit("room:leave");
    localStorage.removeItem("roomCode");
    localStorage.removeItem("resumeToken");
    set({
      snapshot: undefined,
      roomCode: undefined,
      resumeToken: undefined,
      playerId: undefined
    });
  },

  // Ações do jogo
  startGame() {
    const { socket } = get();
    socket?.emit("game:start");
  },

  requestSecret() {
    const { socket } = get();
    socket?.emit("turn:requestSecret");
  },

  submitHint(text: string) {
    const { socket } = get();
    socket?.emit("turn:submitHint", { text });
  },

  setMyGuess(v: number) {
    set({ myGuess: v });
  },

  submitGuess() {
    const { socket, myGuess } = get();
    socket?.emit("turn:submitGuess", { value: myGuess });
    set({ mySubmitted: true });
  },

  forceReveal() {
    const { socket } = get();
    socket?.emit("turn:reveal");
  },

  nextTurn() {
    const { socket } = get();
    socket?.emit("turn:next");
  },
}));
