import type { Quote, QuizQuestion, Difficulty } from '../../types';
import { getTimeLimitForDifficulty } from '../scoring';
import { filterByDifficulty, pickRandom } from '../helpers';

const GENESIS_DATE = '2009-01-03';

export function generate(
  quotes: Quote[],
  difficulty: Difficulty,
  count: number,
  usedIds: Set<string>
): QuizQuestion[] {
  const timeLimit = getTimeLimitForDifficulty(difficulty, false);
  const questions: QuizQuestion[] = [];

  const available = filterByDifficulty(quotes, difficulty)
    .filter(q => !usedIds.has(q.id) && q.date);

  const picked = pickRandom(available, count);

  for (const quote of picked) {
    const quoteDate = new Date(quote.date);
    const genesisDate = new Date(GENESIS_DATE);
    const isBefore = quoteDate < genesisDate;
    const year = quoteDate.getFullYear();

    // Beginner/intermediate: before or after genesis block
    // Expert/satoshi: which year
    const isAdvanced = difficulty === 'expert' || difficulty === 'satoshi';

    if (isAdvanced) {
      // Year question
      const years = ['2008', '2009', '2010', '2011'];
      const correctYear = year.toString();
      if (!years.includes(correctYear)) {
        // Skip quotes outside our range
        continue;
      }
      const options = years;
      const correctIndex = options.indexOf(correctYear);

      questions.push({
        id: `tc-${quote.id}`,
        type: 'timeline',
        prompt: `What year did Satoshi write this?\n\n"${quote.text}"`,
        quoteId: quote.id,
        options,
        correctIndex,
        explanation: `This was written on ${quote.date}. ${quote.historicalContext || quote.context}`,
        sourceQuote: quote,
        difficulty,
        timeLimit,
      });
    } else {
      // Before/after genesis block
      const options = ['Before the Genesis Block (pre-Jan 3, 2009)', 'After the Genesis Block (post-Jan 3, 2009)'];
      const correctIndex = isBefore ? 0 : 1;

      questions.push({
        id: `tc-${quote.id}`,
        type: 'timeline',
        prompt: `Was this said before or after the Bitcoin Genesis Block (January 3, 2009)?\n\n"${quote.text}"`,
        quoteId: quote.id,
        options,
        correctIndex,
        explanation: `This was written on ${quote.date}, ${isBefore ? 'before' : 'after'} the Genesis Block. ${quote.historicalContext || quote.context}`,
        sourceQuote: quote,
        difficulty,
        timeLimit,
      });
    }

    usedIds.add(quote.id);
  }

  return questions;
}
