import type { Quote, Difficulty } from '../types';

export function shuffleArray<T>(arr: T[]): T[] {
  const result = [...arr];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

export function pickRandom<T>(arr: T[], count: number): T[] {
  const shuffled = shuffleArray(arr);
  return shuffled.slice(0, Math.min(count, shuffled.length));
}

const DIFFICULTY_ORDER: Record<Difficulty, number> = {
  beginner: 0,
  intermediate: 1,
  expert: 2,
  satoshi: 3,
};

export function filterByDifficulty(quotes: Quote[], difficulty: Difficulty): Quote[] {
  const maxLevel = DIFFICULTY_ORDER[difficulty];
  return quotes.filter(q => DIFFICULTY_ORDER[q.difficulty] <= maxLevel);
}

export function truncateText(text: string, maxLen: number): string {
  if (text.length <= maxLen) return text;
  return text.slice(0, maxLen - 1) + '…';
}
