import { describe, expect, it } from 'vitest';
import { bestMove, calculateWinner, computerMove, emptyBoard, isDraw, nextPlayer } from './game';
import { SquareValue } from '../types';

const b = (s: string): SquareValue[] =>
  s.split('').map((c) => (c === 'X' || c === 'O' ? c : null));

describe('calculateWinner', () => {
  it('finds no winner on an empty board', () => {
    expect(calculateWinner(emptyBoard())).toEqual({ winner: null, line: null });
  });
  it('finds a row, a column and a diagonal', () => {
    expect(calculateWinner(b('XXX......'))).toEqual({ winner: 'X', line: [0, 1, 2] });
    expect(calculateWinner(b('.O..O..O.'))).toEqual({ winner: 'O', line: [1, 4, 7] });
    expect(calculateWinner(b('..X.X.X..'))).toEqual({ winner: 'X', line: [2, 4, 6] });
  });
});

describe('isDraw / nextPlayer', () => {
  it('detects a draw only on a full board without a winner', () => {
    expect(isDraw(b('XOXXOOOXX'))).toBe(true);
    expect(isDraw(b('XXXOO.O..'))).toBe(false);
    expect(isDraw(b('XOXXOOOX.'))).toBe(false);
  });
  it('alternates players starting with X', () => {
    expect(nextPlayer(emptyBoard())).toBe('X');
    expect(nextPlayer(b('X........'))).toBe('O');
    expect(nextPlayer(b('XO.......'))).toBe('X');
  });
});

describe('bestMove', () => {
  it('takes a winning move', () => {
    expect(bestMove(b('OO.XX....'), 'O')).toBe(2);
  });
  it('blocks the opponent', () => {
    expect(bestMove(b('XX..O....'), 'O')).toBe(2);
  });
  it('never loses against itself (always a draw)', () => {
    let squares = emptyBoard();
    while (!calculateWinner(squares).winner && squares.includes(null)) {
      squares = squares.slice();
      squares[bestMove(squares, nextPlayer(squares))] = nextPlayer(squares);
    }
    expect(isDraw(squares)).toBe(true);
  });
});

describe('computerMove', () => {
  it('returns -1 when the game is over', () => {
    expect(computerMove(b('XXXOO....'), 'O', 'hard')).toBe(-1);
  });
  it('easy mode plays a legal random move', () => {
    const move = computerMove(b('XO.......'), 'X', 'easy', () => 0);
    expect(move).toBe(2);
  });
});
