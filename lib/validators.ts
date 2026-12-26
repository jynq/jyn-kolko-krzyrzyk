import { Difficulty, GameMode, Score } from '../types';

export const isGameMode = (value: unknown): value is GameMode => value === 'pvp' || value === 'cpu';

export const isDifficulty = (value: unknown): value is Difficulty => value === 'easy' || value === 'hard';

const isCount = (value: unknown): value is number => Number.isInteger(value) && (value as number) >= 0;

export const isScore = (value: unknown): value is Score => {
  if (typeof value !== 'object' || value === null) return false;
  const { X, O, draws } = value as Partial<Record<keyof Score, unknown>>;
  return isCount(X) && isCount(O) && isCount(draws);
};
