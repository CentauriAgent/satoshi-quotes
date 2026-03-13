import type { Quote, QuizQuestion, Difficulty } from '../../types';
import { shuffleArray } from '../helpers';
import { generate as genDidSatoshiSay } from './didSatoshiSay';
import { generate as genWhoSaidIt } from './whoSaidIt';
import { generate as genCompleteTheQuote } from './completeTheQuote';
import { generate as genTimelineChallenge } from './timelineChallenge';
import { generate as genContextDetective } from './contextDetective';

const FINAL_QUESTION_COUNT = 21;

export function generate(
  quotes: Quote[],
  _difficulty: Difficulty, // Always expert+ for Final Satoshi
  _count: number, // Always 21
  usedIds: Set<string>
): QuizQuestion[] {
  // Final Satoshi always uses expert difficulty
  const difficulty: Difficulty = 'expert';
  const questionsPerMode = 4; // 4 per mode × 5 modes = 20, +1 extra

  const allQuestions: QuizQuestion[] = [];

  // Generate questions from each mode
  const didSay = genDidSatoshiSay(quotes, difficulty, questionsPerMode + 1, usedIds);
  const whoSaid = genWhoSaidIt(quotes, difficulty, questionsPerMode, usedIds);
  const complete = genCompleteTheQuote(quotes, difficulty, questionsPerMode, usedIds);
  const timeline = genTimelineChallenge(quotes, difficulty, questionsPerMode, usedIds);
  const context = genContextDetective(quotes, difficulty, questionsPerMode, usedIds);

  allQuestions.push(...didSay, ...whoSaid, ...complete, ...timeline, ...context);

  // Override time limits for Final Satoshi (stricter)
  const finalQuestions = shuffleArray(allQuestions).slice(0, FINAL_QUESTION_COUNT);
  return finalQuestions.map(q => ({
    ...q,
    timeLimit: 20, // 20s per question for Final Satoshi
    id: `fs-${q.id}`,
  }));
}
