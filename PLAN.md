# Satoshi Quotes — Project Plan

**Goal:** Build a fun, interactive website showcasing Satoshi Nakamoto's sayings and quotes. Educate and preserve this information for future generations.

**Tech Stack:** Vite + React + TypeScript

---

## 📜 Attribution

All quotes sourced from the **[Satoshi Nakamoto Institute](https://satoshi.nakamotoinstitute.org/)** — the most comprehensive archive of Satoshi's writings. We'll include proper attribution and links back to the original sources.

---

## 🎯 Core Features

### MVP (Phase 1)
- [ ] **Random Quote Generator** — Click to get a new Satoshi quote
- [ ] **Quote Categories** — Economics, Privacy, Technology, Philosophy, Bitcoin Vision
- [ ] **Source Attribution** — Link to original source (Bitcointalk, mailing list, whitepaper)
- [ ] **Search** — Find quotes by keyword
- [ ] **Mobile-friendly** — Clean, responsive design

### Phase 2 (Interactive Quiz Game)
- [ ] **Full Quiz System** — See detailed spec below
- [ ] **Timeline View** — Quotes in chronological order with context
- [ ] **Daily Quote** — Subscribe via email or Nostr DM
- [ ] **Share to Nostr** — One-click posting with proper attribution
- [ ] **Zap Support** — V4V for the project

### Phase 3 (Community)
- [ ] **Leaderboards** — Top quiz scores (Nostr identity integration)
- [ ] **Achievements/Badges** — Unlock as you learn
- [ ] **Translations** — Multi-language support
- [ ] **API** — Let others embed Satoshi quotes

---

## 🎮 Quiz Game — Deep Dive

The quiz is the centerpiece for education. Multiple game modes, progressive difficulty, and genuine learning.

### Game Modes

#### 1. "Did Satoshi Say This?" (True/False)
- Present a quote
- User guesses: Satoshi or Not Satoshi
- "Not Satoshi" quotes sourced from: Hal Finney, Nick Szabo, Wei Dai, Adam Back, Craig Wright (for the fakes), random crypto bros
- **After answer:** Show source, context, and explanation

#### 2. "Who Said It?" (Multiple Choice)
- Present a quote from Bitcoin's early days
- Options: Satoshi, Hal Finney, Nick Szabo, Adam Back, etc.
- Teaches the broader cypherpunk history
- **Difficulty scaling:** Easy = obvious quotes, Hard = subtle technical discussions

#### 3. "Complete the Quote" (Fill in the Blank)
- Show partial quote with key word/phrase blanked out
- Multiple choice options for the missing piece
- Tests actual comprehension vs recognition
- Example: "The root problem with conventional currency is all the ___ that's required to make it work" → [trust, regulation, inflation, technology]

#### 4. "Timeline Challenge"
- Present a Satoshi quote
- Guess: Before or After Bitcoin launch? (Jan 3, 2009)
- Or: Which year? (2008, 2009, 2010)
- Teaches the evolution of Satoshi's thinking

#### 5. "Context Detective"
- Show a quote
- Multiple choice: What was Satoshi responding to?
  - A. Scalability concerns
  - B. Mining centralization
  - C. Double-spend criticism
  - D. Government regulation fears
- Deep educational value

#### 6. "The Final Satoshi" (Boss Mode)
- 21 questions (obviously)
- Mix of all modes
- No hints, strict timer
- Leaderboard ranking

### Difficulty Levels

**Beginner (Orange Pilled)**
- Famous quotes everyone knows
- "Chancellor on brink of second bailout for banks"
- Generous time limits
- Hints available

**Intermediate (Node Runner)**
- Technical quotes about Bitcoin's design
- Responses to specific criticisms
- Moderate time pressure
- Limited hints

**Expert (Full Node)**
- Obscure forum posts
- Email excerpts
- Subtle distinctions between similar quotes
- No hints, strict timing

**Satoshi Mode**
- Only the hardest
- Must identify fake quotes crafted to sound like Satoshi
- Requires deep understanding of Satoshi's writing style
- Hall of Fame for completers

### Quiz UX Flow

```
1. Choose Game Mode
2. Select Difficulty
3. Play (10-21 questions per round)
4. After each question:
   - ✅ Correct / ❌ Wrong
   - Show full quote + source
   - "Learn More" expands context
   - Optional: Share this quote to Nostr
5. End screen:
   - Score breakdown
   - Quotes you missed (study list)
   - Share score to Nostr
   - Zap the project if you learned something
```

### Educational Layer

Every question teaches:
- **The Quote** — What Satoshi actually said
- **The Source** — Where it came from (with link)
- **The Context** — What was happening at the time
- **The Insight** — Why this quote matters for Bitcoin today

---

## 📚 Content Sources

All quotes from **Satoshi Nakamoto Institute** (satoshi.nakamotoinstitute.org):

1. **Bitcoin Whitepaper** (Oct 2008)
2. **Cryptography Mailing List** (2008-2010)
3. **Bitcointalk.org Forum Posts** (2009-2010)
4. **P2P Foundation** (Feb 2009)
5. **Emails** (Hal Finney, Mike Hearn, Gavin Andresen, etc.)

**For "Not Satoshi" quiz options:**
- Hal Finney's writings
- Nick Szabo's Bit Gold papers
- Wei Dai's B-money proposal
- Adam Back's Hashcash
- Craig Wright's nonsense (for obvious fakes)

---

## 🛠 Tech Stack

- **Framework:** Vite + React + TypeScript
- **Styling:** Tailwind CSS (dark theme, Bitcoin orange + purple accents)
- **State:** Zustand or React Context (quiz state, scores)
- **Data:** JSON files with quotes + metadata
- **Routing:** React Router
- **Hosting:** Vercel, Surge.sh, or GitHub Pages
- **Nostr Integration:** 
  - NIP-07 for signing shares
  - NWC for zaps
  - Optionally: Nostr login for leaderboards

---

## 🎨 Design Vibe

- Dark theme (Bitcoin orange accents)
- Clean typography (quotes should feel weighty)
- Minimalist — let Satoshi's words speak
- Quiz UI: Satisfying animations, clear feedback
- Easter eggs for Bitcoiners (block height references, 21 questions, etc.)

---

## 📝 Data Structure

### Quote
```typescript
interface Quote {
  id: string;
  text: string;
  source: 'whitepaper' | 'bitcointalk' | 'mailinglist' | 'p2pfoundation' | 'email';
  sourceUrl: string;
  date: string; // ISO date
  context: string;
  respondingTo?: string; // What prompted this quote
  categories: ('economics' | 'privacy' | 'technology' | 'philosophy' | 'scaling' | 'mining' | 'skeptics')[];
  difficulty: 'beginner' | 'intermediate' | 'expert' | 'satoshi';
  isFamous: boolean; // For easy mode
}
```

### Quiz Question
```typescript
interface QuizQuestion {
  id: string;
  type: 'true-false' | 'who-said' | 'complete' | 'timeline' | 'context';
  quoteId?: string;
  fakeQuote?: string; // For "Did Satoshi Say This?" fakes
  fakeAuthor?: string;
  options?: string[];
  correctAnswer: string | number;
  explanation: string;
  difficulty: 'beginner' | 'intermediate' | 'expert' | 'satoshi';
}
```

---

## 🚀 Action Items

### Phase 1: Foundation
1. [ ] Scaffold Vite + React + TS project
2. [ ] Scrape/compile quotes from Nakamoto Institute
3. [ ] Build JSON database with full metadata
4. [ ] Create core UI components (QuoteCard, Search, Categories)
5. [ ] Deploy MVP

### Phase 2: Quiz
6. [ ] Design quiz state machine
7. [ ] Build question generator from quote database
8. [ ] Implement all 6 game modes
9. [ ] Add difficulty progression
10. [ ] Score tracking + local storage

### Phase 3: Social
11. [ ] Nostr share integration
12. [ ] Zap button
13. [ ] Leaderboards (Nostr-based identity)
14. [ ] Achievements system

---

## 💡 Name Ideas

- SatoshiSays.com
- SatoshiWisdom.com  
- WordsOfSatoshi.com
- TheSatoshiArchive.com
- SatoshiSpoke.com
- LearnSatoshi.com

---

## Timeline

- **This week:** Compile quote database from Nakamoto Institute
- **Next week:** Scaffold app, build MVP (quotes + search)
- **Week after:** Quiz system v1
- **Ongoing:** Polish, community feedback, more quiz modes

---

*"If you don't believe it or don't get it, I don't have the time to try to convince you, sorry." — Satoshi Nakamoto, Bitcointalk, July 2010*
