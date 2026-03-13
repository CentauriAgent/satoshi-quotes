import type { Quote, QuizQuestion, Difficulty } from '../../types';
import { getTimeLimitForDifficulty } from '../scoring';
import { shuffleArray, filterByDifficulty, pickRandom } from '../helpers';

// Words that make good blanks — meaningful, not trivial
const IMPORTANT_WORDS = [
  'trust', 'peer-to-peer', 'cryptographic', 'proof', 'currency', 'electronic',
  'cash', 'transaction', 'node', 'network', 'block', 'chain', 'hash', 'signature',
  'mining', 'privacy', 'anonymous', 'decentralized', 'consensus', 'security',
  'government', 'bank', 'financial', 'institution', 'double-spending', 'timestamp',
  'CPU', 'power', 'energy', 'digital', 'coin', 'payment', 'money', 'value',
  'trusted', 'third', 'party', 'inflation', 'supply', 'scarce', 'open',
  'source', 'software', 'freedom', 'censorship', 'attack', 'majority',
];

// Plausible wrong alternatives for common key words
const ALTERNATIVES: Record<string, string[]> = {
  trust: ['regulation', 'technology', 'infrastructure'],
  proof: ['authority', 'permission', 'consensus'],
  currency: ['commodity', 'protocol', 'database'],
  cash: ['asset', 'token', 'commodity'],
  privacy: ['speed', 'scalability', 'transparency'],
  security: ['efficiency', 'scalability', 'flexibility'],
  network: ['database', 'server', 'protocol'],
  consensus: ['authority', 'regulation', 'arbitration'],
  government: ['corporation', 'institution', 'marketplace'],
  bank: ['exchange', 'marketplace', 'corporation'],
  decentralized: ['automated', 'encrypted', 'distributed'],
  anonymous: ['encrypted', 'private', 'secure'],
  freedom: ['efficiency', 'innovation', 'regulation'],
  digital: ['virtual', 'electronic', 'physical'],
  money: ['data', 'energy', 'credit'],
  power: ['memory', 'bandwidth', 'storage'],
  value: ['utility', 'cost', 'price'],
  attack: ['update', 'audit', 'fork'],
};

function findBlankableWord(text: string): { word: string; index: number } | null {
  const words = text.split(/\s+/);
  // Find important words in the quote
  const candidates: { word: string; index: number }[] = [];
  for (let i = 0; i < words.length; i++) {
    const clean = words[i].replace(/[^a-zA-Z-]/g, '').toLowerCase();
    if (clean.length >= 3 && IMPORTANT_WORDS.includes(clean)) {
      candidates.push({ word: clean, index: i });
    }
  }
  if (candidates.length === 0) {
    // Fallback: pick a long word (5+ chars)
    for (let i = 0; i < words.length; i++) {
      const clean = words[i].replace(/[^a-zA-Z-]/g, '').toLowerCase();
      if (clean.length >= 5) {
        candidates.push({ word: clean, index: i });
      }
    }
  }
  if (candidates.length === 0) return null;
  return candidates[Math.floor(Math.random() * candidates.length)];
}

function getAlternatives(correctWord: string): string[] {
  const lower = correctWord.toLowerCase();
  if (ALTERNATIVES[lower]) {
    return shuffleArray(ALTERNATIVES[lower]).slice(0, 3);
  }
  // Generate generic plausible alternatives
  const generic = [
    'regulation', 'technology', 'infrastructure', 'innovation',
    'authority', 'efficiency', 'transparency', 'complexity',
    'automation', 'centralization', 'verification', 'authentication',
  ].filter(w => w !== lower);
  return shuffleArray(generic).slice(0, 3);
}

export function generate(
  quotes: Quote[],
  difficulty: Difficulty,
  count: number,
  usedIds: Set<string>
): QuizQuestion[] {
  const timeLimit = getTimeLimitForDifficulty(difficulty, false);
  const questions: QuizQuestion[] = [];

  const available = filterByDifficulty(quotes, difficulty)
    .filter(q => !usedIds.has(q.id) && q.text.split(/\s+/).length >= 8);

  const picked = pickRandom(available, count * 2); // Pick more to account for failures

  for (const quote of picked) {
    if (questions.length >= count) break;

    const blank = findBlankableWord(quote.text);
    if (!blank) continue;

    const words = quote.text.split(/\s+/);
    // Replace the word while keeping punctuation
    const blankedText = words
      .map((w, i) => (i === blank.index ? w.replace(/[a-zA-Z-]+/, '______') : w))
      .join(' ');

    const wrongOptions = getAlternatives(blank.word);
    const options = shuffleArray([blank.word, ...wrongOptions]);
    const correctIndex = options.indexOf(blank.word);

    questions.push({
      id: `ctq-${quote.id}`,
      type: 'fill-blank',
      prompt: `Complete the Satoshi quote:\n\n"${blankedText}"`,
      quoteId: quote.id,
      options,
      correctIndex,
      explanation: `The correct word is "${blank.word}". Full quote: "${quote.text}" — ${quote.explanation || quote.context}`,
      sourceQuote: quote,
      difficulty,
      timeLimit,
    });
    usedIds.add(quote.id);
  }

  return questions;
}
