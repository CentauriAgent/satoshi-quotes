import type { QuoteCategory } from '../types';
import CategoryBadge from './CategoryBadge';

const ALL_CATEGORIES: QuoteCategory[] = [
  'economics', 'privacy', 'technology', 'philosophy', 'scaling', 'mining', 'skeptics',
];

interface CategoryFilterProps {
  selected: QuoteCategory | null;
  onChange: (category: QuoteCategory | null) => void;
}

export default function CategoryFilter({ selected, onChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
      <button
        onClick={() => onChange(null)}
        className={`inline-flex items-center rounded-full border px-3 py-1.5 text-sm font-medium transition-all cursor-pointer ${
          selected === null
            ? 'bg-[#F7931A]/20 text-[#F7931A] border-[#F7931A]/50 ring-2 ring-[#F7931A]/30'
            : 'bg-gray-800/60 text-gray-400 border-gray-700/50 hover:text-white hover:border-gray-600'
        }`}
        type="button"
      >
        All
      </button>
      {ALL_CATEGORIES.map((cat) => (
        <CategoryBadge
          key={cat}
          category={cat}
          size="md"
          active={selected === cat}
          onClick={() => onChange(selected === cat ? null : cat)}
        />
      ))}
    </div>
  );
}
