// ──────────────────────────────────────
// QUOTE DATA
// ──────────────────────────────────────

export type QuoteSource = 'whitepaper' | 'bitcointalk' | 'mailinglist' | 'p2pfoundation' | 'email';

export type QuoteCategory = 'economics' | 'privacy' | 'technology' | 'philosophy' | 'scaling' | 'mining' | 'skeptics';

export type Difficulty = 'beginner' | 'intermediate' | 'expert' | 'satoshi';

export interface Quote {
  id: string;
  text: string;
  author: 'satoshi';
  source: QuoteSource;
  sourceUrl: string;
  date: string;
  context: string;
  respondingTo?: string;
  categories: QuoteCategory[];
  difficulty: Difficulty;
  isFamous: boolean;
  explanation?: string;
  historicalContext?: string;
  quizHint?: string;
}

export interface NonSatoshiQuote {
  id: string;
  text: string;
  author: string;
  source: string;
  sourceUrl?: string;
  date?: string;
  context?: string;
}

// ──────────────────────────────────────
// QUIZ SYSTEM
// ──────────────────────────────────────

export type GameMode =
  | 'did-satoshi-say'
  | 'who-said-it'
  | 'complete-the-quote'
  | 'timeline-challenge'
  | 'context-detective'
  | 'final-satoshi';

export type QuestionType = 'true-false' | 'multiple-choice' | 'fill-blank' | 'timeline' | 'context';

export interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;
  quoteId?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  sourceQuote?: Quote;
  difficulty: Difficulty;
  timeLimit: number;
}

export interface QuizConfig {
  mode: GameMode;
  difficulty: Difficulty;
  questionCount: number;
  timerEnabled: boolean;
  hintsAllowed: boolean;
}

// ──────────────────────────────────────
// GAME STATE
// ──────────────────────────────────────

export interface GameState {
  config: QuizConfig | null;
  status: 'idle' | 'playing' | 'reviewing' | 'finished';
  questions: QuizQuestion[];
  currentIndex: number;
  answers: PlayerAnswer[];
  timeRemaining: number;
  score: number;
  streak: number;
  bestStreak: number;
  multiplier: number;
  startGame: (config: QuizConfig) => void;
  answerQuestion: (selectedIndex: number) => void;
  nextQuestion: () => void;
  useHint: () => void;
  tickTimer: () => void;
  finishGame: () => void;
  resetGame: () => void;
}

export interface PlayerAnswer {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
  timeSpent: number;
  hintUsed: boolean;
}

export interface GameResult {
  mode: GameMode;
  difficulty: Difficulty;
  score: number;
  totalQuestions: number;
  correctCount: number;
  bestStreak: number;
  totalTime: number;
  answers: PlayerAnswer[];
  timestamp: number;
}

// ──────────────────────────────────────
// HIGH SCORES
// ──────────────────────────────────────

export interface HighScore {
  mode: GameMode;
  difficulty: Difficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  date: string;
}
