import { describe, expect, it } from 'vitest';
import { parseStored } from './usePersistentState';
import { isDifficulty, isGameMode, isScore } from './validators';

const EMPTY = { X: 0, O: 0, draws: 0 };

describe('parseStored', () => {
  it('returns a valid stored value', () => {
    expect(parseStored('{"X":2,"O":1,"draws":3}', isScore, EMPTY)).toEqual({ X: 2, O: 1, draws: 3 });
    expect(parseStored('"cpu"', isGameMode, 'pvp')).toBe('cpu');
  });
  it('falls back when nothing is stored', () => {
    expect(parseStored(null, isScore, EMPTY)).toBe(EMPTY);
  });
  it.each(['not json', 'null', '[]', '{"X":1}', '{"X":"1","O":0,"draws":0}', '{"X":-1,"O":0,"draws":0}'])(
    'falls back for the corrupted score %s',
    (raw) => {
      expect(parseStored(raw, isScore, EMPTY)).toBe(EMPTY);
    },
  );
  it('falls back for an unknown mode or difficulty', () => {
    expect(parseStored('"online"', isGameMode, 'pvp')).toBe('pvp');
    expect(parseStored('"medium"', isDifficulty, 'hard')).toBe('hard');
  });
});
