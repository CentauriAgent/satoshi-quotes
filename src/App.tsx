import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HomePage from './pages/HomePage';
import BrowsePage from './pages/BrowsePage';
import TimelinePage from './pages/TimelinePage';
import SearchResultsPage from './pages/SearchResultsPage';
import QuizSelectPage from './pages/QuizSelectPage';
import QuizPlayPage from './pages/QuizPlayPage';
import QuizResultsPage from './pages/QuizResultsPage';
import LeaderboardPage from './pages/LeaderboardPage';
import AboutPage from './pages/AboutPage';
import DailyQuotePage from './pages/DailyQuotePage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/browse/:category" element={<BrowsePage />} />
          <Route path="/daily" element={<DailyQuotePage />} />
          <Route path="/timeline" element={<TimelinePage />} />
          <Route path="/search" element={<SearchResultsPage />} />
          <Route path="/quiz" element={<QuizSelectPage />} />
          <Route path="/quiz/play" element={<QuizPlayPage />} />
          <Route path="/quiz/results" element={<QuizResultsPage />} />
          <Route path="/quiz/leaderboard" element={<LeaderboardPage />} />
          <Route path="/about" element={<AboutPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
