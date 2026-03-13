import { useState, useCallback } from 'react';
import type { HighScore } from '../types';

const STORAGE_KEY = 'satoshi-quotes-highscores';

function loadScores(): HighScore[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function useLocalScores() {
  const [scores, setScores] = useState<HighScore[]>(loadScores);

  const addScore = useCallback((score: HighScore) => {
    setScores((prev) => {
      const next = [...prev, score].sort((a, b) => b.score - a.score).slice(0, 50);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  return { scores, addScore };
}
