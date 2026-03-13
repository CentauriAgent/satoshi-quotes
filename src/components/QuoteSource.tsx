import type { QuoteSource as QuoteSourceType } from '../types';

const sourceConfig: Record<QuoteSourceType, { label: string; icon: string; color: string }> = {
  whitepaper: { label: 'Whitepaper', icon: '📄', color: 'bg-amber-900/40 text-amber-300 border-amber-700/40' },
  bitcointalk: { label: 'Bitcointalk', icon: '💬', color: 'bg-blue-900/40 text-blue-300 border-blue-700/40' },
  mailinglist: { label: 'Mailing List', icon: '📧', color: 'bg-green-900/40 text-green-300 border-green-700/40' },
  p2pfoundation: { label: 'P2P Foundation', icon: '🌐', color: 'bg-purple-900/40 text-purple-300 border-purple-700/40' },
  email: { label: 'Email', icon: '✉️', color: 'bg-gray-700/40 text-gray-300 border-gray-600/40' },
};

interface QuoteSourceProps {
  source: QuoteSourceType;
  sourceUrl?: string;
}

export default function QuoteSource({ source, sourceUrl }: QuoteSourceProps) {
  const config = sourceConfig[source];
  const content = (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-medium ${config.color}`}>
      <span>{config.icon}</span>
      {config.label}
    </span>
  );

  if (sourceUrl) {
    return (
      <a
        href={sourceUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="no-underline hover:brightness-125 transition-all"
        title={`View on ${config.label}`}
      >
        {content}
      </a>
    );
  }

  return content;
}
