import { Player, SquareValue, WinState } from '../types';

export const WINNING_LINES: readonly (readonly [number, number, number])[] = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

export const emptyBoard = (): SquareValue[] => Array(9).fill(null);

export const calculateWinner = (squares: SquareValue[]): WinState => {
  for (const [a, b, c] of WINNING_LINES) {
    const v = squares[a];
    if (v && v === squares[b] && v === squares[c]) {
      return { winner: v, line: [a, b, c] };
    }
  }
  return { winner: null, line: null };
};

export const isDraw = (squares: SquareValue[]): boolean =>
  !calculateWinner(squares).winner && squares.every((s) => s !== null);

/** X always starts, so the player to move follows from the number of marks. */
export const nextPlayer = (squares: SquareValue[]): Player =>
  squares.filter(Boolean).length % 2 === 0 ? 'X' : 'O';

export const otherPlayer = (p: Player): Player => (p === 'X' ? 'O' : 'X');

const emptyIndexes = (squares: SquareValue[]) =>
  squares.flatMap((s, i) => (s === null ? [i] : []));

const minimax = (squares: SquareValue[], me: Player, turn: Player, depth: number): number => {
  const { winner } = calculateWinner(squares);
  if (winner) return winner === me ? 10 - depth : depth - 10;
  const moves = emptyIndexes(squares);
  if (moves.length === 0) return 0;

  const scores = moves.map((i) => {
    const next = squares.slice();
    next[i] = turn;
    return minimax(next, me, otherPlayer(turn), depth + 1);
  });
  return turn === me ? Math.max(...scores) : Math.min(...scores);
};

/** Best move for `me` (perfect play). Returns -1 when the board is full or decided. */
export const bestMove = (squares: SquareValue[], me: Player): number => {
  if (calculateWinner(squares).winner) return -1;
  const moves = emptyIndexes(squares);
  let best = -1;
  let bestScore = -Infinity;
  for (const i of moves) {
    const next = squares.slice();
    next[i] = me;
    const score = minimax(next, me, otherPlayer(me), 1);
    if (score > bestScore) {
      bestScore = score;
      best = i;
    }
  }
  return best;
};

export type Difficulty = 'easy' | 'hard';

/** Easy mode plays a random move most of the time, so it can be beaten. */
export const computerMove = (
  squares: SquareValue[],
  me: Player,
  difficulty: Difficulty,
  random: () => number = Math.random,
): number => {
  const moves = emptyIndexes(squares);
  if (moves.length === 0 || calculateWinner(squares).winner) return -1;
  if (difficulty === 'easy' && random() < 0.6) {
    return moves[Math.floor(random() * moves.length)];
  }
  return bestMove(squares, me);
};
