import { useState } from 'react';
import type { Quote } from '../types';

interface ShareButtonProps {
  quote: Quote;
}

export default function ShareButton({ quote }: ShareButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const text = `"${quote.text}"\n\n— Satoshi Nakamoto\n📅 ${quote.date}\n🔗 ${quote.sourceUrl}\n\n#bitcoin #satoshi`;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <button
      onClick={handleShare}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium hover:bg-purple-900/30 transition-colors cursor-pointer"
      style={{ color: 'var(--nostr-purple)' }}
      title="Copy Nostr-formatted text"
      type="button"
    >
      <span className="text-sm">🟣</span>
      {copied ? 'Copied!' : 'Share to Nostr'}
    </button>
  );
}
