import { create } from 'zustand';
import type { GameState, QuizConfig, PlayerAnswer } from '../types';
import { generateQuestions, scoreAnswer } from '../quiz/engine';
import { getStreakMultiplier } from '../quiz/scoring';

export const useGameStore = create<GameState>((set, get) => ({
  config: null,
  status: 'idle',
  questions: [],
  currentIndex: 0,
  answers: [],
  timeRemaining: 0,
  score: 0,
  streak: 0,
  bestStreak: 0,
  multiplier: 1,

  startGame: (config: QuizConfig) => {
    const questions = generateQuestions(config);
    set({
      config,
      status: 'playing',
      questions,
      currentIndex: 0,
      answers: [],
      timeRemaining: questions.length > 0 ? questions[0].timeLimit : 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      multiplier: 1,
    });
  },

  answerQuestion: (selectedIndex: number) => {
    const state = get();
    if (state.status !== 'playing') return;
    const question = state.questions[state.currentIndex];
    if (!question) return;

    const correct = selectedIndex === question.correctIndex;
    const timeSpent = question.timeLimit - state.timeRemaining;

    const newStreak = correct ? state.streak + 1 : 0;
    const newBestStreak = Math.max(state.bestStreak, newStreak);
    const newMultiplier = getStreakMultiplier(newStreak);

    const points = scoreAnswer(
      correct,
      correct ? newStreak : state.streak,
      state.config?.difficulty || 'beginner',
      state.timeRemaining,
      question.timeLimit
    );

    const answer: PlayerAnswer = {
      questionId: question.id,
      selectedIndex,
      correct,
      timeSpent,
      hintUsed: false,
    };

    set({
      answers: [...state.answers, answer],
      score: state.score + points,
      streak: newStreak,
      bestStreak: newBestStreak,
      multiplier: newMultiplier,
      status: 'reviewing',
    });
  },

  nextQuestion: () => {
    const state = get();
    const nextIndex = state.currentIndex + 1;
    if (nextIndex >= state.questions.length) {
      set({ status: 'finished' });
    } else {
      set({
        currentIndex: nextIndex,
        timeRemaining: state.questions[nextIndex].timeLimit,
        status: 'playing',
      });
    }
  },

  useHint: () => {
    // TODO: implement hint logic for future phases
  },

  tickTimer: () => {
    const state = get();
    if (state.status !== 'playing') return;
    const newTime = Math.max(0, state.timeRemaining - 1);
    if (newTime === 0) {
      // Time's up — auto-answer wrong
      const question = state.questions[state.currentIndex];
      if (question) {
        const answer: PlayerAnswer = {
          questionId: question.id,
          selectedIndex: -1, // no answer
          correct: false,
          timeSpent: question.timeLimit,
          hintUsed: false,
        };
        set({
          timeRemaining: 0,
          answers: [...state.answers, answer],
          streak: 0,
          multiplier: 1,
          status: 'reviewing',
        });
      }
    } else {
      set({ timeRemaining: newTime });
    }
  },

  finishGame: () => set({ status: 'finished' }),

  resetGame: () =>
    set({
      config: null,
      status: 'idle',
      questions: [],
      currentIndex: 0,
      answers: [],
      timeRemaining: 0,
      score: 0,
      streak: 0,
      bestStreak: 0,
      multiplier: 1,
    }),
}));
