// Types for the puzzle game

export interface Position {
  row: number;
  col: number;
}

export type Board = number[][]; // 4x4, 0 = empty space

export interface GameState {
  board: Board;
  moves: number;
  time: number;
  status: 'idle' | 'playing' | 'won';
  boardSeed: string;
}

export interface PuzzleConfig {
  board: Board;
  boardSeed: string;
}

export interface LeaderboardEntry {
  id: string;
  player_name: string;
  moves: number;
  time: number;
  board_seed: string;
  created_at: string;
}

export interface ScorePayload {
  player_name: string;
  moves: number;
  time: number;
  board_seed: string;
}
