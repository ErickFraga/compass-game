import { create } from "zustand";
import type { Snapshot } from "../types";
import type { Socket } from "socket.io-client";

type State = {
  socket?: Socket;
  snapshot?: Snapshot;
  playerId?: string;
  resumeToken?: string;
  roomCode?: string;
  playerName: string;
  setPlayerName: (n: string) => void;

  connect: (s: Socket) => void;
  createRoom: () => Promise<void>;
  joinRoom: (code: string) => Promise<void>;
  resume: () => Promise<boolean>;
  rename: (name: string) => void;
  leave: () => void;
};

export const useGameStore = create<State>((set, get) => ({
  playerName: localStorage.getItem("playerName") ?? "",
  setPlayerName: (n) => { localStorage.setItem("playerName", n); set({ playerName: n }); },

  connect: (socket) => {
    set({ socket });
    socket.on("room:snapshot", (snap: Snapshot) => set({ snapshot: snap, roomCode: snap.code }));
  },

  async createRoom() {
    const { socket, playerName } = get(); if (!socket) return;
    await new Promise<void>((res) => {
      socket.emit("room:create", { name: playerName }, (resp: any) => {
        if (resp?.error) return alert(resp.error);
        set({ playerId: resp.playerId, resumeToken: resp.resumeToken, snapshot: resp.snapshot, roomCode: resp.code });
        localStorage.setItem("resumeToken", resp.resumeToken);
        localStorage.setItem("roomCode", resp.code);
        res();
      });
    });
  },

  async joinRoom(code: string) {
    const { socket, playerName } = get(); if (!socket) return;
    await new Promise<void>((res) => {
      socket.emit("room:join", { code, name: playerName }, (resp: any) => {
        if (resp?.error) return alert(resp.error);
        set({ playerId: resp.playerId, resumeToken: resp.resumeToken, snapshot: resp.snapshot, roomCode: resp.code });
        localStorage.setItem("resumeToken", resp.resumeToken);
        localStorage.setItem("roomCode", resp.code);
        res();
      });
    });
  },

  async resume() {
    const { socket } = get(); if (!socket) return false;
    const resumeToken = localStorage.getItem("resumeToken");
    const code = localStorage.getItem("roomCode");
    if (!resumeToken || !code) return false;
    return await new Promise<boolean>((res) => {
      socket.emit("room:resume", { code, resumeToken }, (resp: any) => {
        if (resp?.error) return res(false);
        set({ playerId: resp.playerId, snapshot: resp.snapshot, roomCode: resp.code, resumeToken });
        res(true);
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
