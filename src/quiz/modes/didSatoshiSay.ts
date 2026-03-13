import type { Quote, QuizQuestion, Difficulty } from '../../types';
import fakesData from '../../data/quiz-fakes.json';
import { getTimeLimitForDifficulty } from '../scoring';
import { shuffleArray, filterByDifficulty, pickRandom } from '../helpers';

interface FakeQuote {
  id: string;
  text: string;
  fakeAuthor: string;
  whyFake: string;
  categories: string[];
  difficulty: string;
}

const fakes: FakeQuote[] = fakesData as FakeQuote[];

export function generate(
  quotes: Quote[],
  difficulty: Difficulty,
  count: number,
  usedIds: Set<string>
): QuizQuestion[] {
  const timeLimit = getTimeLimitForDifficulty(difficulty, false);
  const questions: QuizQuestion[] = [];

  const availableQuotes = filterByDifficulty(quotes, difficulty).filter(q => !usedIds.has(q.id));
  const availableFakes = fakes.filter(f => !usedIds.has(f.id) && filterFakeDifficulty(f.difficulty, difficulty));

  const realCount = Math.ceil(count / 2);
  const fakeCount = count - realCount;

  // Generate real Satoshi questions (answer: TRUE)
  const pickedReal = pickRandom(availableQuotes, realCount);
  for (const quote of pickedReal) {
    questions.push({
      id: `dss-${quote.id}`,
      type: 'true-false',
      prompt: quote.text,
      quoteId: quote.id,
      options: ['Satoshi Said This ✓', 'Not Satoshi ✗'],
      correctIndex: 0,
      explanation: `✅ This IS a real Satoshi quote. ${quote.explanation || quote.context}`,
      sourceQuote: quote,
      difficulty,
      timeLimit,
    });
    usedIds.add(quote.id);
  }

  // Generate fake questions (answer: FALSE)
  const pickedFake = pickRandom(availableFakes, fakeCount);
  for (const fake of pickedFake) {
    questions.push({
      id: `dss-${fake.id}`,
      type: 'true-false',
      prompt: fake.text,
      quoteId: fake.id,
      options: ['Satoshi Said This ✓', 'Not Satoshi ✗'],
      correctIndex: 1,
      explanation: `❌ Satoshi never said this. ${fake.whyFake}`,
      difficulty,
      timeLimit,
    });
    usedIds.add(fake.id);
  }

  return shuffleArray(questions);
}

function filterFakeDifficulty(fakeDiff: string, target: Difficulty): boolean {
  const order: Record<string, number> = { beginner: 0, intermediate: 1, expert: 2, satoshi: 3 };
  return (order[fakeDiff] ?? 0) <= (order[target] ?? 0);
}
