// Tipos baseados no exemplo fornecido

export interface Player {
  id: string;
  name: string;
  connected: boolean;
  score: number;
}

export interface Theme {
  left: string;
  right: string;
  id: string;
}

export type TurnPhase = "WAITING_HINT" | "COLLECTING_GUESSES" | "REVEALING" | "SCORING";

export interface Guess {
  playerId: string;
  value: number;
  submittedAt: number;
}

export interface Turn {
  orderIndex: number;
  giverId: string;
  theme: Theme;
  phase: TurnPhase;
  seed: string;
  secret: number;
  commit: string;
  guesses: Record<string, Guess>;
  hint: string;
  revealedAt: number;
}

export interface Game {
  status: "playing" | "lobby";
  order: string[];
  currentTurn: number;
  roundsPlayed: number;
  turn: Turn;
}

export interface Snapshot {
  code: string;
  status: "lobby" | "playing";
  hostId: string;
  players: Player[];
  game?: Game;
}

