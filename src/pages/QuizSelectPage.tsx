import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import type { GameMode, Difficulty, QuizConfig } from '../types';
import { getQuestionCount } from '../quiz/scoring';

interface ModeInfo {
  id: GameMode;
  title: string;
  emoji: string;
  description: string;
  color: string;
}

const MODES: ModeInfo[] = [
  {
    id: 'did-satoshi-say',
    title: 'Did Satoshi Say This?',
    emoji: '🤔',
    description: 'True or false — can you tell real Satoshi quotes from fakes?',
    color: 'border-blue-500/40 hover:border-blue-400',
  },
  {
    id: 'who-said-it',
    title: 'Who Said It?',
    emoji: '👤',
    description: 'Satoshi, Hal Finney, Nick Szabo, or Adam Back? Pick the author.',
    color: 'border-purple-500/40 hover:border-purple-400',
  },
  {
    id: 'complete-the-quote',
    title: 'Complete the Quote',
    emoji: '✏️',
    description: 'Fill in the missing word from famous Satoshi quotes.',
    color: 'border-green-500/40 hover:border-green-400',
  },
  {
    id: 'timeline-challenge',
    title: 'Timeline Challenge',
    emoji: '📅',
    description: 'Before or after the Genesis Block? Place quotes in history.',
    color: 'border-yellow-500/40 hover:border-yellow-400',
  },
  {
    id: 'context-detective',
    title: 'Context Detective',
    emoji: '🔍',
    description: 'What was Satoshi responding to? Uncover the conversation.',
    color: 'border-teal-500/40 hover:border-teal-400',
  },
  {
    id: 'final-satoshi',
    title: 'The Final Satoshi',
    emoji: '₿',
    description: '21 questions. All modes. No hints. The ultimate Bitcoin knowledge test.',
    color: 'border-orange-500/40 hover:border-orange-400',
  },
];

const DIFFICULTIES: { id: Difficulty; label: string; emoji: string; desc: string }[] = [
  { id: 'beginner', label: 'Beginner', emoji: '🟢', desc: '30s timer, famous quotes' },
  { id: 'intermediate', label: 'Intermediate', emoji: '🟡', desc: '20s timer, mixed quotes' },
  { id: 'expert', label: 'Expert', emoji: '🔴', desc: '15s timer, obscure quotes' },
  { id: 'satoshi', label: 'Satoshi Mode', emoji: '🟠', desc: '10s timer, only the hardest' },
];

export default function QuizSelectPage() {
  const [selectedMode, setSelectedMode] = useState<GameMode | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | null>(null);
  const startGame = useGameStore((s) => s.startGame);
  const navigate = useNavigate();

  const handleStart = () => {
    if (!selectedMode) return;

    const isFinal = selectedMode === 'final-satoshi';
    const difficulty = isFinal ? 'expert' : (selectedDifficulty || 'beginner');

    const config: QuizConfig = {
      mode: selectedMode,
      difficulty,
      questionCount: getQuestionCount(isFinal),
      timerEnabled: true,
      hintsAllowed: !isFinal && (difficulty === 'beginner' || difficulty === 'intermediate'),
    };

    startGame(config);
    navigate('/quiz/play');
  };

  const isFinal = selectedMode === 'final-satoshi';

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-2" style={{ color: 'var(--btc-orange)' }}>
        ⚡ Quiz Mode
      </h1>
      <p className="text-gray-400 mb-8">Test your knowledge of Satoshi Nakamoto's writings</p>

      {/* Mode Selection */}
      <h2 className="text-xl font-semibold mb-4 text-white">Choose Your Mode</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
        {MODES.map((mode) => (
          <button
            key={mode.id}
            onClick={() => setSelectedMode(mode.id)}
            className={`text-left p-4 rounded-xl border-2 transition-all duration-200 cursor-pointer ${
              selectedMode === mode.id
                ? 'border-orange-500 bg-orange-900/20 ring-2 ring-orange-500/30'
                : `border-gray-700 bg-gray-800/50 ${mode.color}`
            }`}
          >
            <div className="text-2xl mb-2">{mode.emoji}</div>
            <h3 className="font-bold text-white mb-1">{mode.title}</h3>
            <p className="text-sm text-gray-400">{mode.description}</p>
          </button>
        ))}
      </div>

      {/* Difficulty Selection (skip for Final Satoshi) */}
      {selectedMode && !isFinal && (
        <>
          <h2 className="text-xl font-semibold mb-4 text-white">Select Difficulty</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
            {DIFFICULTIES.map((diff) => (
              <button
                key={diff.id}
                onClick={() => setSelectedDifficulty(diff.id)}
                className={`p-3 rounded-lg border-2 transition-all duration-200 text-center cursor-pointer ${
                  selectedDifficulty === diff.id
                    ? 'border-orange-500 bg-orange-900/20'
                    : 'border-gray-700 bg-gray-800/50 hover:border-gray-500'
                }`}
              >
                <div className="text-lg">{diff.emoji}</div>
                <div className="font-semibold text-white text-sm">{diff.label}</div>
                <div className="text-xs text-gray-400 mt-1">{diff.desc}</div>
              </button>
            ))}
          </div>
        </>
      )}

      {/* Final Satoshi disclaimer */}
      {isFinal && (
        <div className="mb-8 p-4 rounded-lg border border-orange-700/40 bg-orange-900/10">
          <p className="text-orange-400 font-semibold">₿ The Final Satoshi — Boss Mode</p>
          <p className="text-sm text-gray-400 mt-1">
            21 questions from all modes. Expert difficulty. 20 seconds per question. No hints.
            Only for those who truly know the words of Satoshi.
          </p>
        </div>
      )}

      {/* Start Button */}
      {selectedMode && (isFinal || selectedDifficulty) && (
        <button
          onClick={handleStart}
          className="w-full sm:w-auto px-8 py-3 rounded-xl font-bold text-lg text-white transition-all duration-200 hover:scale-105 cursor-pointer"
          style={{ backgroundColor: 'var(--btc-orange)' }}
        >
          🚀 Start Quiz
        </button>
      )}
    </div>
  );
}
