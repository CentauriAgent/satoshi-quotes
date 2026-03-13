interface ProgressBarProps {
  current: number;
  total: number;
  isFinalSatoshi?: boolean;
}

export default function ProgressBar({ current, total, isFinalSatoshi }: ProgressBarProps) {
  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400">
          Question {current + 1} of {total}
        </span>
        {isFinalSatoshi && (
          <span className="text-xs font-bold" style={{ color: 'var(--btc-orange)' }}>
            ₿ The Final Satoshi
          </span>
        )}
      </div>
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden flex gap-0.5">
        {Array.from({ length: total }).map((_, i) => (
          <div
            key={i}
            className={`flex-1 h-full rounded-sm transition-colors duration-300 ${
              i < current
                ? 'bg-green-500'
                : i === current
                ? isFinalSatoshi ? 'bg-orange-500 animate-pulse' : 'bg-blue-500 animate-pulse'
                : 'bg-gray-600'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
