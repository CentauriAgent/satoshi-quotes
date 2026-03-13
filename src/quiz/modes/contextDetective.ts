import type { Quote, QuizQuestion, Difficulty } from '../../types';
import { getTimeLimitForDifficulty } from '../scoring';
import { shuffleArray, filterByDifficulty, pickRandom } from '../helpers';

// Plausible context options for generating wrong answers
const CONTEXT_POOL = [
  'Responding to criticism about Bitcoin\'s energy consumption',
  'Explaining Bitcoin\'s monetary policy to a skeptic',
  'Discussing privacy features of the Bitcoin protocol',
  'Defending against claims that Bitcoin enables illegal activity',
  'Explaining how Bitcoin\'s proof-of-work consensus works',
  'Responding to concerns about Bitcoin\'s scalability',
  'Discussing the Genesis Block and its significance',
  'Addressing fears about a 51% attack on the network',
  'Explaining why Bitcoin has a fixed supply of 21 million',
  'Debating the merits of centralized vs decentralized systems',
  'Responding to a question about Bitcoin\'s transaction speed',
  'Discussing how Bitcoin handles double-spending',
  'Explaining the whitepaper to a newcomer on the mailing list',
  'Addressing concerns about quantum computing threats',
  'Discussing the role of nodes in the Bitcoin network',
  'Responding to early adopters asking about mining difficulty',
  'Explaining Bitcoin\'s scripting language capabilities',
  'Discussing potential use cases beyond peer-to-peer payments',
  'Addressing a bug report about the Bitcoin software',
  'Explaining why anonymity matters for electronic cash',
];

export function generate(
  quotes: Quote[],
  difficulty: Difficulty,
  count: number,
  usedIds: Set<string>
): QuizQuestion[] {
  const timeLimit = getTimeLimitForDifficulty(difficulty, false);
  const questions: QuizQuestion[] = [];

  // Only use quotes with good context
  const available = filterByDifficulty(quotes, difficulty)
    .filter(q => !usedIds.has(q.id) && q.context && q.context.length > 20);

  const picked = pickRandom(available, count);

  for (const quote of picked) {
    const correctContext = quote.context;

    // Pick 3 wrong contexts that are different from the correct one
    const wrongContexts = shuffleArray(
      CONTEXT_POOL.filter(c => !similarContext(c, correctContext))
    ).slice(0, 3);

    if (wrongContexts.length < 3) continue;

    const options = shuffleArray([correctContext, ...wrongContexts]);
    const correctIndex = options.indexOf(correctContext);

    questions.push({
      id: `cd-${quote.id}`,
      type: 'context',
      prompt: `What was the context for this Satoshi quote?\n\n"${quote.text}"`,
      quoteId: quote.id,
      options,
      correctIndex,
      explanation: `${quote.context}. ${quote.historicalContext || ''} Source: ${quote.source}`,
      sourceQuote: quote,
      difficulty,
      timeLimit,
    });
    usedIds.add(quote.id);
  }

  return questions;
}

function similarContext(a: string, b: string): boolean {
  const wordsA = new Set(a.toLowerCase().split(/\s+/));
  const wordsB = new Set(b.toLowerCase().split(/\s+/));
  let overlap = 0;
  for (const w of wordsA) {
    if (wordsB.has(w) && w.length > 3) overlap++;
  }
  return overlap > 3;
}
