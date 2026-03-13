import { useMemo } from 'react';
import { quotes, getQuotesByCategory, searchQuotes } from '../data';
import type { Quote, QuoteCategory } from '../types';

export function useQuotes(category?: QuoteCategory, query?: string): Quote[] {
  return useMemo(() => {
    if (query) return searchQuotes(query);
    if (category) return getQuotesByCategory(category);
    return quotes;
  }, [category, query]);
}
