import type { Difficulty } from '../types';

const STREAK_MULTIPLIERS: [number, number][] = [
  [9, 3],
  [6, 2],
  [3, 1.5],
  [0, 1],
];

const DIFFICULTY_MULTIPLIERS: Record<Difficulty, number> = {
  beginner: 1,
  intermediate: 1.5,
  expert: 2,
  satoshi: 3,
};

const BASE_POINTS = 100;
const MAX_TIME_BONUS = 50;

export function getStreakMultiplier(streak: number): number {
  for (const [threshold, mult] of STREAK_MULTIPLIERS) {
    if (streak >= threshold) return mult;
  }
  return 1;
}

export function getDifficultyMultiplier(difficulty: Difficulty): number {
  return DIFFICULTY_MULTIPLIERS[difficulty];
}

export function calculateTimeBonus(timeLeft: number, timeLimit: number): number {
  if (timeLimit <= 0 || timeLeft <= 0) return 0;
  const fraction = timeLeft / timeLimit;
  return Math.round(MAX_TIME_BONUS * fraction);
}

export function scoreAnswer(
  correct: boolean,
  streak: number,
  difficulty: Difficulty,
  timeLeft: number,
  timeLimit: number,
  hintUsed: boolean
): number {
  if (!correct) return 0;
  const base = hintUsed ? BASE_POINTS / 2 : BASE_POINTS;
  const streakMult = getStreakMultiplier(streak);
  const diffMult = getDifficultyMultiplier(difficulty);
  const timeBonus = calculateTimeBonus(timeLeft, timeLimit);
  return Math.round(base * streakMult * diffMult + timeBonus);
}

export function getTimeLimitForDifficulty(difficulty: Difficulty, isFinalSatoshi: boolean): number {
  if (isFinalSatoshi) {
    return difficulty === 'satoshi' ? 8 : difficulty === 'expert' ? 12 : 20;
  }
  switch (difficulty) {
    case 'beginner': return 30;
    case 'intermediate': return 20;
    case 'expert': return 15;
    case 'satoshi': return 10;
  }
}

export function getQuestionCount(isFinalSatoshi: boolean): number {
  return isFinalSatoshi ? 21 : 10;
}
