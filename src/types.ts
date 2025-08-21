export interface Snapshot {
  code: string;
  status: "lobby" | "playing";
  hostId: string;
  players: { id: string; name: string; connected: boolean }[];
}
