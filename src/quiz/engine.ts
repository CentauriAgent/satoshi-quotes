import type { Quote, QuizQuestion, QuizConfig, GameMode, Difficulty } from '../types';
import { quotes } from '../data';
import { scoreAnswer as calcScore } from './scoring';
import { generate as genDidSatoshiSay } from './modes/didSatoshiSay';
import { generate as genWhoSaidIt } from './modes/whoSaidIt';
import { generate as genCompleteTheQuote } from './modes/completeTheQuote';
import { generate as genTimelineChallenge } from './modes/timelineChallenge';
import { generate as genContextDetective } from './modes/contextDetective';
import { generate as genFinalSatoshi } from './modes/finalSatoshi';

type ModeGenerator = (
  quotes: Quote[],
  difficulty: Difficulty,
  count: number,
  usedIds: Set<string>
) => QuizQuestion[];

const MODE_GENERATORS: Record<GameMode, ModeGenerator> = {
  'did-satoshi-say': genDidSatoshiSay,
  'who-said-it': genWhoSaidIt,
  'complete-the-quote': genCompleteTheQuote,
  'timeline-challenge': genTimelineChallenge,
  'context-detective': genContextDetective,
  'final-satoshi': genFinalSatoshi,
};

export function generateQuestions(config: QuizConfig): QuizQuestion[] {
  const generator = MODE_GENERATORS[config.mode];
  const usedIds = new Set<string>();
  return generator(quotes, config.difficulty, config.questionCount, usedIds);
}

export function scoreAnswer(
  correct: boolean,
  streak: number,
  difficulty: Difficulty,
  timeLeft: number,
  timeLimit: number,
  hintUsed: boolean = false
): number {
  return calcScore(correct, streak, difficulty, timeLeft, timeLimit, hintUsed);
}
