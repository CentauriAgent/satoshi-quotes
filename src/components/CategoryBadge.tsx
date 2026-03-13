import type { QuoteCategory } from '../types';

const categoryColors: Record<QuoteCategory, string> = {
  economics: 'bg-green-900/60 text-green-300 border-green-700/50',
  privacy: 'bg-purple-900/60 text-purple-300 border-purple-700/50',
  technology: 'bg-blue-900/60 text-blue-300 border-blue-700/50',
  philosophy: 'bg-amber-900/60 text-amber-300 border-amber-700/50',
  scaling: 'bg-cyan-900/60 text-cyan-300 border-cyan-700/50',
  mining: 'bg-orange-900/60 text-orange-300 border-orange-700/50',
  skeptics: 'bg-red-900/60 text-red-300 border-red-700/50',
};

const categoryLabels: Record<QuoteCategory, string> = {
  economics: '💰 Economics',
  privacy: '🔒 Privacy',
  technology: '⚙️ Technology',
  philosophy: '🧠 Philosophy',
  scaling: '📈 Scaling',
  mining: '⛏️ Mining',
  skeptics: '🛡️ Skeptics',
};

interface CategoryBadgeProps {
  category: QuoteCategory;
  onClick?: () => void;
  active?: boolean;
  size?: 'sm' | 'md';
}

export default function CategoryBadge({ category, onClick, active, size = 'sm' }: CategoryBadgeProps) {
  const base = categoryColors[category] || 'bg-gray-800 text-gray-300 border-gray-700';
  const sizeClass = size === 'md' ? 'px-3 py-1.5 text-sm' : 'px-2 py-0.5 text-xs';
  const activeRing = active ? 'ring-2 ring-white/40' : '';
  const clickable = onClick ? 'cursor-pointer hover:brightness-125 transition-all' : '';

  const Tag = onClick ? 'button' : 'span';

  return (
    <Tag
      className={`inline-flex items-center rounded-full border font-medium ${base} ${sizeClass} ${activeRing} ${clickable}`}
      onClick={onClick}
      type={onClick ? 'button' : undefined}
    >
      {categoryLabels[category]}
    </Tag>
  );
}

export { categoryLabels, categoryColors };
