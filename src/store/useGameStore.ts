import { create } from "zustand";
import type { Snapshot } from "../types";
import type { Socket } from "socket.io-client";

type ResumeResponse = {
  sessionCode: string;
} | null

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
};

export const useGameStore = create<State>((set, get) => ({
  playerName: localStorage.getItem("playerName") ?? "",
  isConnected: false,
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

    socket.on("room:snapshot", (snap: Snapshot) => set({ snapshot: snap, roomCode: snap.code }));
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
    if (!resumeToken || !code) return null;
    return await new Promise<ResumeResponse>((res) => {
      socket.emit("room:resume", { code, resumeToken }, (resp: any) => {
        if (resp?.error) return res(null);
        set({ playerId: resp.playerId, snapshot: resp.snapshot, roomCode: resp.code, resumeToken });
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
}));
