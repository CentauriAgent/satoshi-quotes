import type { Quote, NonSatoshiQuote, QuizQuestion, Difficulty } from '../../types';
import nonSatoshiData from '../../data/non-satoshi.json';
import { getTimeLimitForDifficulty } from '../scoring';
import { shuffleArray, filterByDifficulty, pickRandom } from '../helpers';

const nonSatoshiQuotes: NonSatoshiQuote[] = nonSatoshiData as NonSatoshiQuote[];

const AUTHORS = ['Satoshi Nakamoto', 'Hal Finney', 'Nick Szabo', 'Adam Back', 'Craig Wright'];

export function generate(
  quotes: Quote[],
  difficulty: Difficulty,
  count: number,
  usedIds: Set<string>
): QuizQuestion[] {
  const timeLimit = getTimeLimitForDifficulty(difficulty, false);
  const questions: QuizQuestion[] = [];

  const availableSatoshi = filterByDifficulty(quotes, difficulty).filter(q => !usedIds.has(q.id));
  const availableNonSatoshi = nonSatoshiQuotes.filter(q => !usedIds.has(q.id));

  // Mix: half Satoshi, half non-Satoshi
  const satoshiCount = Math.ceil(count / 2);
  const nonSatoshiCount = count - satoshiCount;

  // Satoshi questions
  const pickedSatoshi = pickRandom(availableSatoshi, satoshiCount);
  for (const quote of pickedSatoshi) {
    const correctAuthor = 'Satoshi Nakamoto';
    const wrongAuthors = shuffleArray(AUTHORS.filter(a => a !== correctAuthor)).slice(0, 3);
    const options = shuffleArray([correctAuthor, ...wrongAuthors]);
    const correctIndex = options.indexOf(correctAuthor);

    questions.push({
      id: `wsi-${quote.id}`,
      type: 'multiple-choice',
      prompt: `Who said this?\n\n"${quote.text}"`,
      quoteId: quote.id,
      options,
      correctIndex,
      explanation: `This was said by Satoshi Nakamoto. ${quote.explanation || quote.context}`,
      sourceQuote: quote,
      difficulty,
      timeLimit,
    });
    usedIds.add(quote.id);
  }

  // Non-Satoshi questions
  const pickedNonSatoshi = pickRandom(availableNonSatoshi, nonSatoshiCount);
  for (const nsq of pickedNonSatoshi) {
    const correctAuthor = nsq.author;
    const wrongAuthors = shuffleArray(AUTHORS.filter(a => a !== correctAuthor)).slice(0, 3);
    const options = shuffleArray([correctAuthor, ...wrongAuthors]);
    const correctIndex = options.indexOf(correctAuthor);

    questions.push({
      id: `wsi-${nsq.id}`,
      type: 'multiple-choice',
      prompt: `Who said this?\n\n"${nsq.text}"`,
      quoteId: nsq.id,
      options,
      correctIndex,
      explanation: `This was said by ${nsq.author}. ${nsq.context || ''}`,
      difficulty,
      timeLimit,
    });
    usedIds.add(nsq.id);
  }

  return shuffleArray(questions);
}
