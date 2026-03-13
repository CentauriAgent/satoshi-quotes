import quotesData from './quotes.json';
import nonSatoshiData from './non-satoshi.json';
import type { Quote, NonSatoshiQuote } from '../types';

export const quotes: Quote[] = quotesData as Quote[];
export const nonSatoshiQuotes: NonSatoshiQuote[] = nonSatoshiData as NonSatoshiQuote[];

export function getRandomQuote(): Quote {
  return quotes[Math.floor(Math.random() * quotes.length)];
}

export function getQuotesByCategory(category: string): Quote[] {
  return quotes.filter((q) => q.categories.includes(category as Quote['categories'][number]));
}

export function searchQuotes(query: string): Quote[] {
  const lower = query.toLowerCase();
  return quotes.filter(
    (q) =>
      q.text.toLowerCase().includes(lower) ||
      q.context.toLowerCase().includes(lower)
  );
}
