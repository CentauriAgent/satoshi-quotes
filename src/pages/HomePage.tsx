import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { quotes, getRandomQuote } from '../data';
import type { QuoteCategory } from '../types';
import QuoteCard from '../components/QuoteCard';
import CategoryBadge from '../components/CategoryBadge';

const CATEGORIES: QuoteCategory[] = ['economics', 'privacy', 'technology', 'philosophy', 'scaling', 'mining', 'skeptics'];

export default function HomePage() {
  const [featured, setFeatured] = useState(() => getRandomQuote());

  const handleRandom = useCallback(() => {
    setFeatured(getRandomQuote());
  }, []);

  // Stats
  const totalQuotes = quotes.length;
  const totalCategories = CATEGORIES.length;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      {/* Hero */}
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-bold mb-3" style={{ color: 'var(--btc-orange)' }}>
          ₿ Satoshi Quotes
        </h1>
        <p className="text-lg text-gray-400 max-w-xl mx-auto">
          Explore the words of Satoshi Nakamoto — the anonymous creator of Bitcoin.
          Browse, search, and test your knowledge.
        </p>
      </div>

      {/* Stats Bar */}
      <div className="grid grid-cols-3 gap-4 mb-10">
        <div className="bg-[#0D1117] rounded-xl border border-gray-800 p-4 text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--btc-orange)' }}>{totalQuotes}</div>
          <div className="text-xs text-gray-500 mt-1">Quotes</div>
        </div>
        <div className="bg-[#0D1117] rounded-xl border border-gray-800 p-4 text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--btc-orange)' }}>{totalCategories}</div>
          <div className="text-xs text-gray-500 mt-1">Categories</div>
        </div>
        <Link
          to="/quiz"
          className="bg-[#0D1117] rounded-xl border border-gray-800 p-4 text-center no-underline hover:border-purple-700/50 transition-colors group"
        >
          <div className="text-2xl font-bold" style={{ color: 'var(--nostr-purple)' }}>🎮</div>
          <div className="text-xs text-gray-500 mt-1 group-hover:text-purple-400 transition-colors">Take the Quiz</div>
        </Link>
      </div>

      {/* Featured Quote */}
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-gray-300">Featured Quote</h2>
        <button
          onClick={handleRandom}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-[#F7931A]/10 border border-[#F7931A]/30 hover:bg-[#F7931A]/20 transition-colors cursor-pointer"
          style={{ color: 'var(--btc-orange)' }}
          type="button"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Random Quote
        </button>
      </div>

      <div className="mb-12">
        <QuoteCard quote={featured} featured />
      </div>

      {/* Browse by Category */}
      <div className="mb-4">
        <h2 className="text-lg font-semibold text-gray-300 mb-4">Browse by Category</h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <Link key={cat} to={`/browse/${cat}`} className="no-underline">
              <CategoryBadge category={cat} size="md" />
            </Link>
          ))}
        </div>
      </div>

      {/* Daily Quote CTA */}
      <div className="mt-10 bg-gradient-to-r from-[#F7931A]/10 to-[#8B5CF6]/10 rounded-xl border border-gray-800 p-6 text-center">
        <h3 className="text-lg font-semibold mb-2">📅 Daily Quote</h3>
        <p className="text-gray-400 text-sm mb-4">A new Satoshi quote every day — perfect for your morning orange pill.</p>
        <Link
          to="/daily"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors"
          style={{ backgroundColor: 'var(--btc-orange)', color: '#000' }}
        >
          Today&apos;s Quote →
        </Link>
      </div>
    </div>
  );
}
