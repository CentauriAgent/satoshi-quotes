import { useState } from 'react';
import type { Quote } from '../types';
import QuoteCard from './QuoteCard';

const QUOTES_PER_PAGE = 12;

interface QuoteListProps {
  quotes: Quote[];
}

export default function QuoteList({ quotes }: QuoteListProps) {
  const [page, setPage] = useState(0);
  const totalPages = Math.ceil(quotes.length / QUOTES_PER_PAGE);
  const start = page * QUOTES_PER_PAGE;
  const visible = quotes.slice(start, start + QUOTES_PER_PAGE);

  if (quotes.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <span className="text-5xl mb-4">🔍</span>
        <p className="text-gray-400 text-lg mb-1">No quotes found</p>
        <p className="text-gray-600 text-sm">Try adjusting your search or filters.</p>
      </div>
    );
  }

  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        {visible.map((q) => (
          <QuoteCard key={q.id} quote={q} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <nav className="flex items-center justify-center gap-2 mt-8" aria-label="Pagination">
          <button
            onClick={() => setPage((p) => Math.max(0, p - 1))}
            disabled={page === 0}
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            type="button"
          >
            ← Prev
          </button>

          <div className="flex gap-1">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  i === page
                    ? 'bg-[#F7931A] text-black'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800'
                }`}
                type="button"
                aria-current={i === page ? 'page' : undefined}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <button
            onClick={() => setPage((p) => Math.min(totalPages - 1, p + 1))}
            disabled={page === totalPages - 1}
            className="px-3 py-1.5 rounded-lg text-sm font-medium text-gray-400 hover:text-white hover:bg-gray-800 disabled:opacity-30 disabled:cursor-not-allowed transition-colors cursor-pointer"
            type="button"
          >
            Next →
          </button>
        </nav>
      )}

      {/* Count */}
      <p className="text-center text-sm text-gray-600 mt-3">
        Showing {start + 1}–{Math.min(start + QUOTES_PER_PAGE, quotes.length)} of {quotes.length} quotes
      </p>
    </div>
  );
}
