interface ScoreDisplayProps {
  score: number;
  streak: number;
  multiplier: number;
}

export default function ScoreDisplay({ score, streak, multiplier }: ScoreDisplayProps) {
  return (
    <div className="flex items-center gap-4">
      <div className="text-right">
        <div className="text-2xl font-bold" style={{ color: 'var(--btc-orange)' }}>
          {score.toLocaleString()}
        </div>
        <div className="text-xs text-gray-400">points</div>
      </div>
      {streak > 0 && (
        <div className="text-center px-3 py-1 rounded-lg bg-orange-900/30 border border-orange-700/40">
          <div className="text-lg font-bold text-orange-400">
            🔥 {streak}
          </div>
          <div className="text-xs text-orange-400/70">{multiplier}x</div>
        </div>
      )}
    </div>
  );
}
