interface TimerProps {
  timeRemaining: number;
  timeLimit: number;
}

export default function Timer({ timeRemaining, timeLimit }: TimerProps) {
  const fraction = timeLimit > 0 ? timeRemaining / timeLimit : 0;
  const isLow = timeRemaining <= 5;
  const isVeryLow = timeRemaining <= 3;

  return (
    <div className="w-full">
      <div className="flex justify-between items-center mb-1">
        <span className={`text-sm font-mono font-bold ${isLow ? 'text-red-400' : 'text-gray-400'} ${isVeryLow ? 'animate-pulse' : ''}`}>
          {timeRemaining}s
        </span>
        {isLow && <span className="text-xs text-red-400">⏰ Hurry!</span>}
      </div>
      <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-1000 ease-linear ${
            isLow ? 'bg-red-500' : isVeryLow ? 'bg-red-600' : fraction > 0.5 ? 'bg-green-500' : 'bg-yellow-500'
          }`}
          style={{ width: `${fraction * 100}%` }}
        />
      </div>
    </div>
  );
}
