import type { Difficulty } from '../types';

const difficultyConfig: Record<Difficulty, { label: string; color: string }> = {
  beginner: { label: 'Beginner', color: 'bg-green-800/50 text-green-400 border-green-700/40' },
  intermediate: { label: 'Intermediate', color: 'bg-yellow-800/50 text-yellow-400 border-yellow-700/40' },
  expert: { label: 'Expert', color: 'bg-red-800/50 text-red-400 border-red-700/40' },
  satoshi: { label: 'Satoshi', color: 'bg-orange-800/50 text-orange-400 border-orange-700/40' },
};

interface DifficultyBadgeProps {
  difficulty: Difficulty;
}

export default function DifficultyBadge({ difficulty }: DifficultyBadgeProps) {
  const config = difficultyConfig[difficulty];
  return (
    <span className={`inline-flex items-center rounded px-2 py-0.5 text-xs font-medium border ${config.color}`}>
      {config.label}
    </span>
  );
}
