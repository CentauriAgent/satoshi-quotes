import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { quotes } from '../data';
import QuoteCard from '../components/QuoteCard';

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

export default function DailyQuotePage() {
  const { quote, dayLabel } = useMemo(() => {
    const day = getDayOfYear();
    const index = day % quotes.length;
    const now = new Date();
    const label = now.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    return { quote: quotes[index], dayLabel: label };
  }, []);

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 md:py-16">
      {/* Header */}
      <div className="text-center mb-10">
        <p className="text-sm text-gray-500 mb-2">📅 Daily Quote</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-2" style={{ color: 'var(--btc-orange)' }}>
          Today&apos;s Satoshi Quote
        </h1>
        <p className="text-gray-400">{dayLabel}</p>
      </div>

      {/* The Quote */}
      <div className="mb-10">
        <QuoteCard quote={quote} featured />
      </div>

      {/* Navigation */}
      <div className="flex justify-center gap-4">
        <Link
          to="/browse"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium bg-gray-800 text-gray-300 hover:text-white hover:bg-gray-700 no-underline transition-colors"
        >
          Browse All Quotes
        </Link>
        <Link
          to="/quiz"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-medium no-underline transition-colors"
          style={{ backgroundColor: 'var(--nostr-purple)', color: '#fff' }}
        >
          🎮 Take the Quiz
        </Link>
      </div>

      {/* Fun fact */}
      <div className="mt-12 bg-[#0D1117] rounded-xl border border-gray-800 p-6 text-center">
        <p className="text-gray-500 text-sm">
          Come back tomorrow for a new quote. There are{' '}
          <span style={{ color: 'var(--btc-orange)' }}>{quotes.length}</span>{' '}
          Satoshi quotes in our collection — enough for over {Math.floor(quotes.length / 7)} weeks of daily wisdom.
        </p>
      </div>
    </div>
  );
}
