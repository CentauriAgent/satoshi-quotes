# Satoshi Quotes — Architecture & Design

> "The design supports a tremendous variety of possible transaction types that I designed years ago." — Satoshi

---

## 📁 Project Structure

```
satoshi-quotes/
├── index.html
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.ts
├── package.json
├── public/
│   └── favicon.svg
├── src/
│   ├── main.tsx                    # Entry point
│   ├── App.tsx                     # Router + layout wrapper
│   ├── index.css                   # Tailwind imports + custom styles
│   │
│   ├── components/                 # Shared UI components
│   │   ├── Layout.tsx              # Shell: header, footer, page wrapper
│   │   ├── QuoteCard.tsx           # Display a single quote with attribution
│   │   ├── QuoteSource.tsx         # Source badge + link (whitepaper, forum, etc.)
│   │   ├── CategoryBadge.tsx       # Colored category pill
│   │   ├── SearchBar.tsx           # Keyword search input
│   │   ├── DifficultyBadge.tsx     # Difficulty indicator
│   │   ├── ShareButton.tsx         # Share to Nostr (NIP-07)
│   │   ├── ZapButton.tsx           # V4V zap button (NWC)
│   │   ├── Timer.tsx               # Countdown timer for quiz
│   │   ├── ProgressBar.tsx         # Quiz progress indicator
│   │   └── ScoreDisplay.tsx        # Points/streak display
│   │
│   ├── pages/                      # Route-level page components
│   │   ├── HomePage.tsx            # Random quote + featured categories
│   │   ├── BrowsePage.tsx          # Browse all quotes, filter by category
│   │   ├── TimelinePage.tsx        # Chronological timeline view
│   │   ├── SearchResultsPage.tsx   # Search results
│   │   ├── QuizSelectPage.tsx      # Choose game mode + difficulty
│   │   ├── QuizPlayPage.tsx        # Active quiz gameplay
│   │   ├── QuizResultsPage.tsx     # End-of-round score + review
│   │   └── AboutPage.tsx           # Attribution, about the project
│   │
│   ├── quiz/                       # Quiz game logic (separated from UI)
│   │   ├── modes/
│   │   │   ├── didSatoshiSay.ts    # True/false mode generator
│   │   │   ├── whoSaidIt.ts        # Multiple choice author mode
│   │   │   ├── completeTheQuote.ts # Fill-in-the-blank mode
│   │   │   ├── timelineChallenge.ts# Before/after Bitcoin launch
│   │   │   ├── contextDetective.ts # What was Satoshi responding to
│   │   │   └── finalSatoshi.ts     # Boss mode — 21 mixed questions
│   │   ├── engine.ts               # Core quiz engine (next question, scoring, timer)
│   │   ├── scoring.ts              # Points calculation, streaks, multipliers
│   │   └── generator.ts            # Question generator (picks from pool, respects difficulty)
│   │
│   ├── data/
│   │   ├── quotes.json             # All Satoshi quotes with metadata
│   │   ├── non-satoshi.json        # Hal Finney, Szabo, Dai, Back, Wright quotes
│   │   └── loader.ts               # Data access helpers (getRandomQuote, getByCategory, etc.)
│   │
│   ├── store/
│   │   └── useGameStore.ts         # Zustand store for quiz state
│   │
│   ├── hooks/
│   │   ├── useQuotes.ts            # Quote fetching/filtering hook
│   │   ├── useTimer.ts             # Countdown timer hook
│   │   └── useLocalScores.ts       # localStorage high scores hook
│   │
│   └── types/
│       └── index.ts                # All TypeScript interfaces
```

---

## 🧩 Component Tree

```
<App>
  <BrowserRouter>
    <Layout>
      ├── <Header />                    # Logo, nav links, theme
      ├── <Routes>
      │   ├── / → <HomePage>
      │   │       ├── <QuoteCard />         # Random featured quote
      │   │       ├── <CategoryBadge /> x N # Quick category links
      │   │       └── <QuizPromo />         # "Test your knowledge" CTA
      │   │
      │   ├── /browse → <BrowsePage>
      │   │       ├── <SearchBar />
      │   │       ├── <CategoryFilter />
      │   │       └── <QuoteCard /> x N     # Paginated list
      │   │
      │   ├── /timeline → <TimelinePage>
      │   │       └── <TimelineEntry /> x N # Quote + date + context
      │   │
      │   ├── /search?q= → <SearchResultsPage>
      │   │       ├── <SearchBar />
      │   │       └── <QuoteCard /> x N
      │   │
      │   ├── /quiz → <QuizSelectPage>
      │   │       ├── <GameModeCard /> x 6  # One per mode
      │   │       └── <DifficultySelector />
      │   │
      │   ├── /quiz/play → <QuizPlayPage>
      │   │       ├── <ProgressBar />
      │   │       ├── <Timer />
      │   │       ├── <ScoreDisplay />
      │   │       ├── <QuestionRenderer />  # Switches per question type
      │   │       │   ├── <TrueFalseQuestion />
      │   │       │   ├── <MultipleChoiceQuestion />
      │   │       │   ├── <FillBlankQuestion />
      │   │       │   └── <TimelineQuestion />
      │   │       └── <AnswerFeedback />    # Correct/wrong + explanation
      │   │
      │   ├── /quiz/results → <QuizResultsPage>
      │   │       ├── <ScoreSummary />
      │   │       ├── <MissedQuotesList />  # Study the ones you got wrong
      │   │       ├── <ShareButton />
      │   │       └── <ZapButton />
      │   │
      │   └── /about → <AboutPage>
      │
      └── <Footer />                    # Attribution to Nakamoto Institute
    </Layout>
  </BrowserRouter>
</App>
```

---

## 🏗 TypeScript Interfaces

```typescript
// ──────────────────────────────────────
// QUOTE DATA
// ──────────────────────────────────────

type QuoteSource = 'whitepaper' | 'bitcointalk' | 'mailinglist' | 'p2pfoundation' | 'email';

type QuoteCategory = 'economics' | 'privacy' | 'technology' | 'philosophy' | 'scaling' | 'mining' | 'skeptics';

type Difficulty = 'beginner' | 'intermediate' | 'expert' | 'satoshi';

interface Quote {
  id: string;
  text: string;
  author: 'satoshi';                    // Always Satoshi in quotes.json
  source: QuoteSource;
  sourceUrl: string;
  date: string;                         // ISO date "2009-01-03"
  context: string;                      // What was happening
  respondingTo?: string;                // What prompted this quote
  categories: QuoteCategory[];
  difficulty: Difficulty;
  isFamous: boolean;
}

interface NonSatoshiQuote {
  id: string;
  text: string;
  author: string;                       // "Hal Finney", "Nick Szabo", etc.
  source: string;
  sourceUrl?: string;
  date?: string;
  context?: string;
}

// ──────────────────────────────────────
// QUIZ SYSTEM
// ──────────────────────────────────────

type GameMode =
  | 'did-satoshi-say'
  | 'who-said-it'
  | 'complete-the-quote'
  | 'timeline-challenge'
  | 'context-detective'
  | 'final-satoshi';

type QuestionType = 'true-false' | 'multiple-choice' | 'fill-blank' | 'timeline' | 'context';

interface QuizQuestion {
  id: string;
  type: QuestionType;
  prompt: string;                       // The question text or partial quote
  quoteId?: string;                     // Reference to source quote
  options: string[];                    // Answer choices (2 for T/F, 4 for MC)
  correctIndex: number;                 // Index into options[]
  explanation: string;                  // Shown after answering
  sourceQuote?: Quote;                  // Full quote for "learn more"
  difficulty: Difficulty;
  timeLimit: number;                    // Seconds allowed
}

interface QuizConfig {
  mode: GameMode;
  difficulty: Difficulty;
  questionCount: number;                // 10 standard, 21 for Final Satoshi
  timerEnabled: boolean;
  hintsAllowed: boolean;
}

// ──────────────────────────────────────
// GAME STATE (Zustand store)
// ──────────────────────────────────────

interface GameState {
  // Configuration
  config: QuizConfig | null;

  // Active game
  status: 'idle' | 'playing' | 'reviewing' | 'finished';
  questions: QuizQuestion[];
  currentIndex: number;
  answers: PlayerAnswer[];
  timeRemaining: number;

  // Scoring
  score: number;
  streak: number;
  bestStreak: number;
  multiplier: number;

  // Actions
  startGame: (config: QuizConfig) => void;
  answerQuestion: (selectedIndex: number) => void;
  nextQuestion: () => void;
  useHint: () => void;
  tickTimer: () => void;
  finishGame: () => void;
  resetGame: () => void;
}

interface PlayerAnswer {
  questionId: string;
  selectedIndex: number;
  correct: boolean;
  timeSpent: number;                    // How long they took
  hintUsed: boolean;
}

interface GameResult {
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
// HIGH SCORES (localStorage)
// ──────────────────────────────────────

interface HighScore {
  mode: GameMode;
  difficulty: Difficulty;
  score: number;
  correctCount: number;
  totalQuestions: number;
  date: string;
}
```

---

## 🗄 State Management — Zustand

**Why Zustand over Context:**
- Quiz state is complex (timer ticking, streaks, multipliers) — Context would cause excessive re-renders
- Zustand is tiny (~1KB), no boilerplate, no providers
- Selectors let components subscribe to just what they need
- Dead simple for this scope

**Store layout:**

```
useGameStore (Zustand)
├── config          → Quiz settings (mode, difficulty, question count)
├── status          → 'idle' | 'playing' | 'reviewing' | 'finished'
├── questions[]     → Generated questions for current round
├── currentIndex    → Which question we're on
├── answers[]       → Player's answer history
├── score/streak    → Running totals
└── actions         → startGame, answerQuestion, nextQuestion, etc.
```

**What lives outside the store:**
- Quote data → imported from JSON, accessed via `data/loader.ts`
- High scores → `useLocalScores` hook (localStorage)
- Search/filter state → URL params + local component state
- Timer → `useTimer` hook drives `tickTimer` action

---

## 🛣 Routing

```
/                   → HomePage          (random quote, category highlights, quiz CTA)
/browse             → BrowsePage        (all quotes, category filter)
/browse/:category   → BrowsePage        (pre-filtered by category)
/timeline           → TimelinePage      (chronological view)
/search?q=          → SearchResultsPage (keyword search)
/quiz               → QuizSelectPage    (choose mode + difficulty)
/quiz/play          → QuizPlayPage      (active game)
/quiz/results       → QuizResultsPage   (score + review)
/about              → AboutPage         (attribution, about)
```

All routes are client-side (React Router). No server needed — this is a fully static site.

---

## 🎮 Quiz Game Mode Designs

### Mode 1: "Did Satoshi Say This?" (True/False)

**Question generation:**
1. 50% of questions use real Satoshi quotes → answer is TRUE
2. 50% use quotes from `non-satoshi.json` → answer is FALSE
3. Difficulty scales by quote obscurity:
   - Beginner: Famous Satoshi vs. obvious non-Satoshi (Craig Wright nonsense)
   - Expert: Obscure Satoshi vs. Hal Finney technical discussions (hard to tell apart)

**UI:** Large quote card, two big buttons: "Satoshi Said This ✓" / "Not Satoshi ✗"

**After answer:** Reveal real author, source link, and why it matters.

---

### Mode 2: "Who Said It?" (Multiple Choice)

**Question generation:**
1. Pick a quote (could be Satoshi or any cypherpunk)
2. Generate 4 options: correct author + 3 plausible alternatives
3. Options always drawn from: Satoshi, Hal Finney, Nick Szabo, Wei Dai, Adam Back
4. Difficulty scales by how similar the writing styles are

**UI:** Quote at top, 4 author buttons below. Timer visible.

**After answer:** Author bio snippet + where the quote appeared.

---

### Mode 3: "Complete the Quote" (Fill in the Blank)

**Question generation:**
1. Pick a Satoshi quote
2. Blank out a key word or phrase (not random — pick the meaningful word)
3. Generate 4 options: correct word + 3 plausible alternatives
4. Blanked words stored in quote metadata or generated by targeting nouns/concepts

**Example:**
> "The root problem with conventional currency is all the ___ that's required to make it work."
> 
> A) regulation  B) **trust** ✓  C) inflation  D) technology

**UI:** Quote with highlighted blank, 4 word/phrase options.

**After answer:** Full quote revealed, explanation of why that word matters.

---

### Mode 4: "Timeline Challenge" (Before/After)

**Question generation:**
1. Pick a Satoshi quote
2. Ask: "Was this said before or after the Genesis Block?" (Jan 3, 2009)
3. Advanced variant: "What year?" with options [2008, 2009, 2010, 2011]
4. Difficulty: Beginner = before/after binary; Expert = exact year

**UI:** Quote card with a timeline graphic. Before/After buttons (or year selector).

**After answer:** Place the quote on the timeline, show what else was happening in Bitcoin's history.

---

### Mode 5: "Context Detective"

**Question generation:**
1. Pick a Satoshi quote that has `respondingTo` metadata
2. Present the quote
3. Ask: "What was Satoshi responding to?"
4. 4 options: correct context + 3 plausible alternatives

**Example:**
> "If you don't believe it or don't get it, I don't have the time to try to convince you, sorry."
>
> What prompted this?
> A) Mining difficulty concerns  B) **Skeptic calling Bitcoin a waste of energy** ✓  C) Double-spend critique  D) Government regulation fears

**UI:** Quote + "What's the story?" prompt. 4 context cards.

**After answer:** Full conversation context, link to original thread.

---

### Mode 6: "The Final Satoshi" (Boss Mode)

**Question generation:**
1. Exactly 21 questions (the Bitcoin number)
2. Questions drawn from ALL five modes, mixed randomly
3. Weighted toward harder questions
4. No hints, stricter time limits
5. Must complete all 21 — no quitting

**Difficulty:** Always "expert" or "satoshi" tier. This is the gauntlet.

**UI:** Epic progress bar (21 segments, Bitcoin-themed). Tension builds — dramatic styling as you get closer to 21. Special celebration animation if you ace it.

**Scoring:** Separate leaderboard. Completing it at all is an achievement.

---

## 📊 Scoring System

### Base Points
| Result | Points |
|--------|--------|
| Correct answer | 100 |
| Wrong answer | 0 |
| Time bonus (answered fast) | +10 to +50 |
| Hint used (correct) | 50 (half points) |
| Hint used (wrong) | 0 |

### Streak Multiplier
| Streak | Multiplier |
|--------|------------|
| 0-2 correct in a row | 1x |
| 3-4 in a row | 1.5x |
| 5-7 in a row | 2x |
| 8+ in a row | 3x |

Wrong answer resets streak to 0.

### Difficulty Multiplier
| Difficulty | Multiplier |
|------------|------------|
| Beginner | 1x |
| Intermediate | 1.5x |
| Expert | 2x |
| Satoshi Mode | 3x |

### Final Score Formula
```
questionScore = basePoints × streakMultiplier × difficultyMultiplier + timeBonus
totalScore = sum(questionScores)
```

### Time Limits by Difficulty
| Difficulty | Standard Modes | Final Satoshi |
|------------|---------------|---------------|
| Beginner | 30 seconds | — |
| Intermediate | 20 seconds | — |
| Expert | 15 seconds | 12 seconds |
| Satoshi | 10 seconds | 8 seconds |

### Hints
- Available in Beginner and Intermediate only
- Each round gets `floor(questionCount / 3)` hints
- Hint = remove 1 wrong option (multiple choice) or show first letter (fill blank)
- Using a hint halves points for that question

---

## 🔄 Data Flow

```
┌─────────────────────────────────────────────┐
│                  App Start                   │
│  quotes.json + non-satoshi.json loaded       │
│  into memory via data/loader.ts              │
└──────────────────┬──────────────────────────┘
                   │
     ┌─────────────┴─────────────┐
     │                           │
     ▼                           ▼
┌─────────┐              ┌──────────────┐
│  Browse  │              │  Quiz Select │
│  Pages   │              │  Page        │
│          │              │              │
│ loader   │              │ User picks   │
│ .getBy   │              │ mode +       │
│ Category │              │ difficulty   │
│ .search  │              │              │
└─────────┘              └──────┬───────┘
                                │
                    QuizConfig created
                                │
                                ▼
                    ┌───────────────────┐
                    │  generator.ts     │
                    │                   │
                    │  Picks quotes,    │
                    │  builds questions │
                    │  per mode rules   │
                    └────────┬──────────┘
                             │
                   QuizQuestion[] generated
                             │
                             ▼
                    ┌───────────────────┐
                    │  useGameStore     │
                    │  (Zustand)        │
                    │                   │
                    │  Manages:         │
                    │  - questions      │
                    │  - currentIndex   │
                    │  - answers        │
                    │  - score/streak   │
                    │  - timer state    │
                    └────────┬──────────┘
                             │
                     Drives UI updates
                             │
                             ▼
                    ┌───────────────────┐
                    │  QuizPlayPage     │
                    │                   │
                    │  Renders question │
                    │  Collects answer  │
                    │  Shows feedback   │
                    │  Advances game    │
                    └────────┬──────────┘
                             │
                      Game finished
                             │
                             ▼
                    ┌───────────────────┐
                    │  QuizResultsPage  │
                    │                   │
                    │  Score summary    │
                    │  Missed quotes    │
                    │  → localStorage   │
                    │  → Share to Nostr │
                    └───────────────────┘
```

---

## 🎨 Design Decisions & Opinions

1. **No backend.** This is a static site. All data ships as JSON. Quiz scores go to localStorage. Leaderboards (Phase 3) can use Nostr events.

2. **No over-abstraction.** Six quiz modes, six generator files. Each one is a pure function: `(quotes, config) => QuizQuestion[]`. No class hierarchies, no strategy pattern. Just functions.

3. **Zustand, not Context.** The timer ticks every second — Context would re-render everything. Zustand's selectors let `<Timer>` update without touching `<QuoteCard>`.

4. **JSON data, not a database.** We're talking maybe 200-300 quotes. Ship them all. Search client-side. No loading states, no API errors, instant.

5. **Quiz modes are generators, not components.** The mode determines how questions are *built*, not how they're *rendered*. A true/false question and a multiple-choice question render the same way — just different option counts. The `<QuestionRenderer>` switches on `question.type`, not `gameMode`.

6. **Phase 1 and Phase 2 share components.** `<QuoteCard>` is used in Browse, Search, Timeline, AND quiz feedback. One component, many contexts.

7. **Dark theme first.** Bitcoin orange (#F7931A) for accents, deep dark (#0D1117) background, subtle purple (#8B5CF6) for Nostr-related actions. Tailwind makes this trivial.

8. **Mobile-first layout.** Quiz especially — people will play this on their phones. Big tap targets, no hover-dependent interactions.

---

## 🗒 Implementation Notes

- **Quote IDs:** Use slugified format like `"btc-whitepaper-trust"` or `"bitcointalk-2010-07-convince"`. Human-readable, stable.
- **"Complete the Quote" blanks:** Store as a `blankWord` field in quote metadata, or generate by picking the longest noun/adjective. Start with manual curation for quality.
- **Timer:** `useTimer` hook with `setInterval`. Dispatches `tickTimer()` to Zustand each second. Pauses during answer review.
- **Animations:** Use CSS transitions + Tailwind's `animate-` utilities. No heavy animation library needed. Subtle fade for question transitions, satisfying bounce for correct answers.
- **Accessibility:** Keyboard navigation for quiz answers (1-4 keys), proper ARIA labels, focus management between questions.

---

*Architecture designed for Phase 1 + Phase 2 scope. Phase 3 (leaderboards, achievements, API) can extend without restructuring — Nostr identity slots into the store, achievements are derived from GameResult history.*
