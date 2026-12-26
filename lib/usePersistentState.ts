import { useEffect, useState } from 'react';

export const parseStored = <T>(raw: string | null, isValid: (value: unknown) => value is T, fallback: T): T => {
  if (raw === null) return fallback;
  try {
    const value: unknown = JSON.parse(raw);
    return isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
};

export function usePersistentState<T>(key: string, initial: T, isValid: (value: unknown) => value is T) {
  const [value, setValue] = useState<T>(() => {
    try {
      return parseStored(window.localStorage.getItem(key), isValid, initial);
    } catch {
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable (private mode, quota); the game still works.
    }
  }, [key, value]);

  return [value, setValue] as const;
}
