import { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import { useLocalScores } from '../hooks/useLocalScores';
import type { HighScore } from '../types';

const MODE_LABELS: Record<string, string> = {
  'did-satoshi-say': 'Did Satoshi Say This?',
  'who-said-it': 'Who Said It?',
  'complete-the-quote': 'Complete the Quote',
  'timeline-challenge': 'Timeline Challenge',
  'context-detective': 'Context Detective',
  'final-satoshi': 'The Final Satoshi',
};

export default function QuizResultsPage() {
  const navigate = useNavigate();
  const { config, questions, answers, score, bestStreak, resetGame } = useGameStore();
  const { addScore } = useLocalScores();

  const correctCount = answers.filter((a) => a.correct).length;
  const totalQuestions = questions.length;
  const percentage = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;

  // Save score on mount
  useEffect(() => {
    if (config && totalQuestions > 0) {
      const highScore: HighScore = {
        mode: config.mode,
        difficulty: config.difficulty,
        score,
        correctCount,
        totalQuestions,
        date: new Date().toISOString(),
      };
      addScore(highScore);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const shareText = useMemo(() => {
    if (!config) return '';
    return `I scored ${score.toLocaleString()} points on "${MODE_LABELS[config.mode] || config.mode}" (${config.difficulty})!\n\n${correctCount}/${totalQuestions} correct | Best streak: ${bestStreak}🔥\n\nTest your Satoshi knowledge: satoshi-quotes.surge.sh\n\n#Bitcoin #Satoshi`;
  }, [config, score, correctCount, totalQuestions, bestStreak]);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(shareText);
    } catch {
      // Fallback
    }
  };

  const handlePlayAgain = () => {
    resetGame();
    navigate('/quiz');
  };

  if (!config || totalQuestions === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">No results to show</h2>
        <button
          onClick={() => navigate('/quiz')}
          className="px-6 py-2 rounded-lg font-medium text-white cursor-pointer"
          style={{ backgroundColor: 'var(--btc-orange)' }}
        >
          Start a Quiz
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">{getEmoji(percentage)}</div>
        <h1 className="text-3xl font-bold text-white mb-1">
          {getRating(percentage)}
        </h1>
        <p className="text-gray-400">
          {MODE_LABELS[config.mode]} • {config.difficulty}
        </p>
      </div>

      {/* Score Card */}
      <div className="bg-gray-800/50 border border-gray-700 rounded-2xl p-6 mb-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-3xl font-bold" style={{ color: 'var(--btc-orange)' }}>
              {score.toLocaleString()}
            </div>
            <div className="text-xs text-gray-400">Total Points</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">
              {correctCount}/{totalQuestions}
            </div>
            <div className="text-xs text-gray-400">Correct</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-white">
              {percentage}%
            </div>
            <div className="text-xs text-gray-400">Accuracy</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-orange-400">
              🔥 {bestStreak}
            </div>
            <div className="text-xs text-gray-400">Best Streak</div>
          </div>
        </div>
      </div>

      {/* Question Review */}
      <h2 className="text-lg font-semibold text-white mb-3">Question Review</h2>
      <div className="space-y-3 mb-8">
        {questions.map((q, i) => {
          const answer = answers[i];
          const isCorrect = answer?.correct;
          return (
            <div
              key={q.id}
              className={`p-3 rounded-lg border ${
                isCorrect
                  ? 'border-green-700/40 bg-green-900/10'
                  : 'border-red-700/40 bg-red-900/10'
              }`}
            >
              <div className="flex items-start gap-2">
                <span className="text-lg mt-0.5">{isCorrect ? '✅' : '❌'}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-white line-clamp-2">{q.prompt.split('\n')[0]}</p>
                  {!isCorrect && (
                    <p className="text-xs text-gray-400 mt-1">
                      Correct: {q.options[q.correctIndex]}
                    </p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={handlePlayAgain}
          className="flex-1 px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105 cursor-pointer"
          style={{ backgroundColor: 'var(--btc-orange)' }}
        >
          🎮 Play Again
        </button>
        <button
          onClick={handleShare}
          className="flex-1 px-6 py-3 rounded-xl font-bold text-white border-2 border-purple-500/40 hover:border-purple-400 transition-all cursor-pointer"
        >
          🟣 Share Score
        </button>
        <button
          onClick={() => navigate('/quiz/leaderboard')}
          className="flex-1 px-6 py-3 rounded-xl font-bold text-gray-300 border-2 border-gray-600 hover:border-gray-400 transition-all cursor-pointer"
        >
          🏆 Leaderboard
        </button>
      </div>
    </div>
  );
}

function getEmoji(pct: number): string {
  if (pct === 100) return '👑';
  if (pct >= 90) return '🏆';
  if (pct >= 70) return '⚡';
  if (pct >= 50) return '📚';
  return '🤔';
}

function getRating(pct: number): string {
  if (pct === 100) return 'Perfect Score!';
  if (pct >= 90) return 'Satoshi Scholar!';
  if (pct >= 70) return 'Bitcoin Enthusiast';
  if (pct >= 50) return 'Getting There';
  return 'Keep Learning!';
}
