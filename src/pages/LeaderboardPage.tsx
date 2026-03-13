import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocalScores } from '../hooks/useLocalScores';
import type { GameMode, Difficulty } from '../types';

const MODE_LABELS: Record<GameMode, string> = {
  'did-satoshi-say': 'Did Satoshi Say This?',
  'who-said-it': 'Who Said It?',
  'complete-the-quote': 'Complete the Quote',
  'timeline-challenge': 'Timeline Challenge',
  'context-detective': 'Context Detective',
  'final-satoshi': 'The Final Satoshi',
};

const ALL_MODES: GameMode[] = [
  'did-satoshi-say', 'who-said-it', 'complete-the-quote',
  'timeline-challenge', 'context-detective', 'final-satoshi',
];

const ALL_DIFFICULTIES: Difficulty[] = ['beginner', 'intermediate', 'expert', 'satoshi'];

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const { scores } = useLocalScores();
  const [filterMode, setFilterMode] = useState<GameMode | 'all'>('all');
  const [filterDifficulty, setFilterDifficulty] = useState<Difficulty | 'all'>('all');

  const filtered = scores.filter((s) => {
    if (filterMode !== 'all' && s.mode !== filterMode) return false;
    if (filterDifficulty !== 'all' && s.difficulty !== filterDifficulty) return false;
    return true;
  });

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold" style={{ color: 'var(--btc-orange)' }}>
            🏆 Leaderboard
          </h1>
          <p className="text-gray-400 text-sm mt-1">Your local high scores</p>
        </div>
        <button
          onClick={() => navigate('/quiz')}
          className="px-4 py-2 rounded-lg text-sm font-medium text-white cursor-pointer"
          style={{ backgroundColor: 'var(--btc-orange)' }}
        >
          Play Quiz
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-6">
        <select
          value={filterMode}
          onChange={(e) => setFilterMode(e.target.value as GameMode | 'all')}
          className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-1.5 text-sm text-white"
        >
          <option value="all">All Modes</option>
          {ALL_MODES.map((m) => (
            <option key={m} value={m}>{MODE_LABELS[m]}</option>
          ))}
        </select>
        <select
          value={filterDifficulty}
          onChange={(e) => setFilterDifficulty(e.target.value as Difficulty | 'all')}
          className="bg-gray-800 border border-gray-600 rounded-lg px-3 py-1.5 text-sm text-white"
        >
          <option value="all">All Difficulties</option>
          {ALL_DIFFICULTIES.map((d) => (
            <option key={d} value={d}>{d.charAt(0).toUpperCase() + d.slice(1)}</option>
          ))}
        </select>
      </div>

      {/* Scores List */}
      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-4xl mb-3">🎮</div>
          <p className="text-gray-400">No scores yet. Play a quiz to get on the board!</p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((s, i) => (
            <div
              key={`${s.date}-${i}`}
              className={`flex items-center gap-4 p-4 rounded-xl border ${
                i === 0 ? 'border-orange-600/40 bg-orange-900/10' :
                i === 1 ? 'border-gray-500/40 bg-gray-800/30' :
                i === 2 ? 'border-amber-700/40 bg-amber-900/10' :
                'border-gray-700 bg-gray-800/20'
              }`}
            >
              <div className="text-2xl font-bold w-8 text-center">
                {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `${i + 1}`}
              </div>
              <div className="flex-1 min-w-0">
                <div className="font-semibold text-white text-sm">
                  {MODE_LABELS[s.mode] || s.mode}
                </div>
                <div className="text-xs text-gray-400">
                  {s.difficulty} • {s.correctCount}/{s.totalQuestions} correct •{' '}
                  {new Date(s.date).toLocaleDateString()}
                </div>
              </div>
              <div className="text-xl font-bold" style={{ color: 'var(--btc-orange)' }}>
                {s.score.toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
