import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGameStore } from '../store/useGameStore';
import { useTimer } from '../hooks/useTimer';
import Timer from '../components/Timer';
import ProgressBar from '../components/ProgressBar';
import ScoreDisplay from '../components/ScoreDisplay';

export default function QuizPlayPage() {
  const navigate = useNavigate();
  const {
    config,
    status,
    questions,
    currentIndex,
    answers,
    timeRemaining,
    score,
    streak,
    multiplier,
    answerQuestion,
    nextQuestion,
    resetGame,
  } = useGameStore();

  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);

  // Run timer when playing
  useTimer(status === 'playing');

  // Reset selection when moving to next question
  useEffect(() => {
    if (status === 'playing') {
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  }, [currentIndex, status]);

  // Auto-show review when time runs out
  useEffect(() => {
    if (status === 'reviewing' && selectedAnswer === null) {
      // Time ran out
      setSelectedAnswer(-1);
    }
  }, [status, selectedAnswer]);

  // Navigate to results when game finishes
  useEffect(() => {
    if (status === 'finished') {
      navigate('/quiz/results');
    }
  }, [status, navigate]);

  // Redirect if no game active
  if (!config || questions.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-white mb-4">No active quiz</h2>
        <button
          onClick={() => navigate('/quiz')}
          className="px-6 py-2 rounded-lg font-medium text-white cursor-pointer"
          style={{ backgroundColor: 'var(--btc-orange)' }}
        >
          Choose a Quiz Mode
        </button>
      </div>
    );
  }

  const question = questions[currentIndex];
  if (!question) return null;

  const isReviewing = status === 'reviewing';
  const lastAnswer = isReviewing ? answers[answers.length - 1] : null;
  const isFinalSatoshi = config.mode === 'final-satoshi';

  const handleAnswer = (index: number) => {
    if (isReviewing || selectedAnswer !== null) return; // No double-clicking
    setSelectedAnswer(index);
    answerQuestion(index);
  };

  const handleNext = () => {
    nextQuestion();
  };

  const handleQuit = () => {
    resetGame();
    navigate('/quiz');
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-6">
      {/* Top bar: progress + score */}
      <div className="flex flex-col gap-3 mb-6">
        <div className="flex items-center justify-between">
          <ProgressBar
            current={currentIndex}
            total={questions.length}
            isFinalSatoshi={isFinalSatoshi}
          />
        </div>
        <div className="flex items-center justify-between">
          <Timer timeRemaining={timeRemaining} timeLimit={question.timeLimit} />
          <ScoreDisplay score={score} streak={streak} multiplier={multiplier} />
        </div>
      </div>

      {/* Question */}
      <div className="mb-6">
        <div className="text-xs text-gray-500 uppercase tracking-wider mb-2">
          {getQuestionTypeLabel(question.type)}
        </div>
        <div className="text-lg sm:text-xl text-white font-medium leading-relaxed whitespace-pre-line">
          {question.prompt}
        </div>
      </div>

      {/* Answer Options */}
      <div className={`grid gap-3 mb-6 ${question.options.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
        {question.options.map((option, i) => {
          let btnClass = 'border-gray-600 bg-gray-800/50 hover:border-gray-400 hover:bg-gray-700/50';

          if (isReviewing) {
            if (i === question.correctIndex) {
              btnClass = 'border-green-500 bg-green-900/30 ring-2 ring-green-500/30';
            } else if (i === selectedAnswer && !lastAnswer?.correct) {
              btnClass = 'border-red-500 bg-red-900/30 ring-2 ring-red-500/30';
            } else {
              btnClass = 'border-gray-700 bg-gray-800/30 opacity-50';
            }
          } else if (i === selectedAnswer) {
            btnClass = 'border-blue-500 bg-blue-900/30';
          }

          return (
            <button
              key={i}
              onClick={() => handleAnswer(i)}
              disabled={isReviewing}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${btnClass} ${
                !isReviewing ? 'cursor-pointer' : 'cursor-default'
              }`}
            >
              <span className="text-sm text-gray-400 mr-2">{String.fromCharCode(65 + i)}</span>
              <span className="text-white">{option}</span>
              {isReviewing && i === question.correctIndex && (
                <span className="ml-2">✅</span>
              )}
              {isReviewing && i === selectedAnswer && !lastAnswer?.correct && i !== question.correctIndex && (
                <span className="ml-2">❌</span>
              )}
            </button>
          );
        })}
      </div>

      {/* Post-answer review */}
      {isReviewing && (
        <div className="space-y-4">
          {/* Result banner */}
          <div className={`p-4 rounded-xl border ${
            lastAnswer?.correct
              ? 'border-green-700/40 bg-green-900/20'
              : 'border-red-700/40 bg-red-900/20'
          }`}>
            <div className="text-lg font-bold mb-1">
              {lastAnswer?.correct ? '✅ Correct!' : selectedAnswer === -1 ? '⏰ Time\'s up!' : '❌ Wrong!'}
            </div>
            <p className="text-sm text-gray-300">{question.explanation}</p>
          </div>

          {/* Source + Learn More */}
          {question.sourceQuote && (
            <div>
              <button
                onClick={() => setShowExplanation(!showExplanation)}
                className="text-sm font-medium cursor-pointer flex items-center gap-1"
                style={{ color: 'var(--btc-orange)' }}
              >
                {showExplanation ? '▼' : '▶'} Learn More
              </button>
              {showExplanation && (
                <div className="mt-2 p-3 rounded-lg bg-gray-800/50 border border-gray-700 text-sm">
                  <p className="text-gray-300 mb-2">
                    <span className="text-gray-500">Source:</span>{' '}
                    {question.sourceQuote.source}
                  </p>
                  <p className="text-gray-300 mb-2">
                    <span className="text-gray-500">Date:</span>{' '}
                    {question.sourceQuote.date}
                  </p>
                  <p className="text-gray-300 mb-2">
                    <span className="text-gray-500">Context:</span>{' '}
                    {question.sourceQuote.context}
                  </p>
                  {question.sourceQuote.sourceUrl && (
                    <a
                      href={question.sourceQuote.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm hover:underline"
                      style={{ color: 'var(--btc-orange)' }}
                    >
                      📄 View Original Source →
                    </a>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Next / Finish buttons */}
          <div className="flex gap-3">
            <button
              onClick={handleNext}
              className="flex-1 px-6 py-3 rounded-xl font-bold text-white transition-all hover:scale-105 cursor-pointer"
              style={{ backgroundColor: 'var(--btc-orange)' }}
            >
              {currentIndex + 1 >= questions.length ? '🏁 See Results' : '➡️ Next Question'}
            </button>
            {!isFinalSatoshi && (
              <button
                onClick={handleQuit}
                className="px-4 py-3 rounded-xl border border-gray-600 text-gray-400 hover:text-white hover:border-gray-400 transition-colors cursor-pointer"
              >
                Quit
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function getQuestionTypeLabel(type: string): string {
  switch (type) {
    case 'true-false': return '🤔 True or False';
    case 'multiple-choice': return '👤 Multiple Choice';
    case 'fill-blank': return '✏️ Fill in the Blank';
    case 'timeline': return '📅 Timeline';
    case 'context': return '🔍 Context Detective';
    default: return 'Question';
  }
}
