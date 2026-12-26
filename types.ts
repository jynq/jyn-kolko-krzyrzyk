export type Player = 'X' | 'O';
export type SquareValue = Player | null;

export type GameStatus = 'PLAYING' | 'WON' | 'DRAW';

export interface WinState {
  winner: Player | null;
  line: number[] | null;
}

export type GameMode = 'pvp' | 'cpu';

export type Difficulty = 'easy' | 'hard';

export interface Score {
  X: number;
  O: number;
  draws: number;
}
