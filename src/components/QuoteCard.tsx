import { useState } from 'react';
import type { Quote } from '../types';
import QuoteSource from './QuoteSource';
import CategoryBadge from './CategoryBadge';
import DifficultyBadge from './DifficultyBadge';

interface QuoteCardProps {
  quote: Quote;
  featured?: boolean;
}

export default function QuoteCard({ quote, featured }: QuoteCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `"${quote.text}"\n— Satoshi Nakamoto, ${formatDate(quote.date)}`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShareNostr = async () => {
    const nostrText = `"${quote.text}"\n\n— Satoshi Nakamoto\n📅 ${formatDate(quote.date)}\n🔗 ${quote.sourceUrl}\n\n#bitcoin #satoshi`;
    await navigator.clipboard.writeText(nostrText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article
      className={`group rounded-xl border border-gray-800 p-6 transition-all hover:border-gray-700 ${
        featured ? 'bg-gradient-to-br from-[#1a1a1a] to-[#0D1117]' : 'bg-[#0D1117]'
      }`}
    >
      {/* Quote Text */}
      <blockquote className="relative mb-4">
        <span
          className="absolute -top-4 -left-2 text-5xl font-serif leading-none select-none opacity-60"
          style={{ color: 'var(--btc-orange)' }}
          aria-hidden="true"
        >
          &ldquo;
        </span>
        <p className={`relative z-10 pl-6 leading-relaxed text-gray-100 ${featured ? 'text-xl md:text-2xl' : 'text-base md:text-lg'}`}>
          {quote.text}
        </p>
        <span
          className="text-3xl font-serif leading-none select-none opacity-40 ml-6"
          style={{ color: 'var(--btc-orange)' }}
          aria-hidden="true"
        >
          &rdquo;
        </span>
      </blockquote>

      {/* Context */}
      {quote.context && (
        <p className="text-sm text-gray-500 italic mb-4 pl-6">
          {quote.context}
        </p>
      )}

      {/* Source + Date Row */}
      <div className="flex flex-wrap items-center gap-3 mb-4">
        <QuoteSource source={quote.source} sourceUrl={quote.sourceUrl} />
        <span className="text-xs text-gray-500">
          {formatDate(quote.date)}
        </span>
        <DifficultyBadge difficulty={quote.difficulty} />
      </div>

      {/* Category Pills */}
      <div className="flex flex-wrap gap-1.5 mb-4">
        {quote.categories.map((cat) => (
          <CategoryBadge key={cat} category={cat} />
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-gray-800">
        <a
          href={quote.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
          </svg>
          View Source
        </a>

        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-gray-400 hover:text-white hover:bg-gray-800 transition-colors cursor-pointer"
          title="Copy quote to clipboard"
          type="button"
        >
          {copied ? (
            <>
              <svg className="w-3.5 h-3.5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Copied!
            </>
          ) : (
            <>
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
              </svg>
              Copy
            </>
          )}
        </button>

        <button
          onClick={handleShareNostr}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-purple-900/30 transition-colors cursor-pointer"
          style={{ color: 'var(--nostr-purple)' }}
          title="Copy Nostr-formatted text"
          type="button"
        >
          <span className="text-sm">🟣</span>
          Share to Nostr
        </button>
      </div>
    </article>
  );
}

function formatDate(dateStr: string): string {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
}
