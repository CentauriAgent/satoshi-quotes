import { useState, useMemo, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import type { QuoteCategory, Difficulty, Quote } from '../types';
import { quotes } from '../data';
import SearchBar from '../components/SearchBar';
import CategoryFilter from '../components/CategoryFilter';
import QuoteList from '../components/QuoteList';

type SortOption = 'date-desc' | 'date-asc' | 'source' | 'difficulty';

const DIFFICULTIES: (Difficulty | 'all')[] = ['all', 'beginner', 'intermediate', 'expert', 'satoshi'];

const difficultyOrder: Record<Difficulty, number> = {
  beginner: 0,
  intermediate: 1,
  expert: 2,
  satoshi: 3,
};

function sortQuotes(arr: Quote[], sort: SortOption): Quote[] {
  const sorted = [...arr];
  switch (sort) {
    case 'date-desc':
      return sorted.sort((a, b) => b.date.localeCompare(a.date));
    case 'date-asc':
      return sorted.sort((a, b) => a.date.localeCompare(b.date));
    case 'source':
      return sorted.sort((a, b) => a.source.localeCompare(b.source));
    case 'difficulty':
      return sorted.sort((a, b) => difficultyOrder[a.difficulty] - difficultyOrder[b.difficulty]);
    default:
      return sorted;
  }
}

export default function BrowsePage() {
  const { category: urlCategory } = useParams<{ category?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<QuoteCategory | null>(
    (urlCategory as QuoteCategory) || null
  );
  const [search, setSearch] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty | 'all'>('all');
  const [sort, setSort] = useState<SortOption>('date-desc');

  // Sync URL param changes
  useEffect(() => {
    if (urlCategory) {
      setSelectedCategory(urlCategory as QuoteCategory);
    }
  }, [urlCategory]);

  const filtered = useMemo(() => {
    let result = quotes;

    // Category filter
    if (selectedCategory) {
      result = result.filter((q) => q.categories.includes(selectedCategory));
    }

    // Search filter
    if (search) {
      const lower = search.toLowerCase();
      result = result.filter(
        (q) =>
          q.text.toLowerCase().includes(lower) ||
          q.context.toLowerCase().includes(lower)
      );
    }

    // Difficulty filter
    if (difficulty !== 'all') {
      result = result.filter((q) => q.difficulty === difficulty);
    }

    // Sort
    result = sortQuotes(result, sort);

    return result;
  }, [selectedCategory, search, difficulty, sort]);

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">Browse Quotes</h1>

      {/* Filters */}
      <div className="space-y-4 mb-8">
        {/* Search */}
        <SearchBar value={search} onChange={setSearch} placeholder="Search quote text or context..." />

        {/* Category Filter */}
        <CategoryFilter selected={selectedCategory} onChange={setSelectedCategory} />

        {/* Difficulty + Sort row */}
        <div className="flex flex-wrap items-center gap-4">
          {/* Difficulty */}
          <div className="flex items-center gap-2">
            <label className="text-sm text-gray-500">Difficulty:</label>
            <div className="flex gap-1">
              {DIFFICULTIES.map((d) => (
                <button
                  key={d}
                  onClick={() => setDifficulty(d)}
                  className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer ${
                    difficulty === d
                      ? 'bg-[#F7931A] text-black'
                      : 'bg-gray-800 text-gray-400 hover:text-white'
                  }`}
                  type="button"
                >
                  {d === 'all' ? 'All' : d.charAt(0).toUpperCase() + d.slice(1)}
                </button>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div className="flex items-center gap-2">
            <label htmlFor="sort-select" className="text-sm text-gray-500">Sort:</label>
            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value as SortOption)}
              className="bg-[#0D1117] border border-gray-700 rounded-lg px-3 py-1.5 text-sm text-white focus:outline-none focus:border-[#F7931A]"
            >
              <option value="date-desc">Date (newest)</option>
              <option value="date-asc">Date (oldest)</option>
              <option value="source">Source</option>
              <option value="difficulty">Difficulty</option>
            </select>
          </div>

          {/* Result count */}
          <span className="text-sm text-gray-600 ml-auto">
            {filtered.length} quote{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>
      </div>

      {/* Results */}
      <QuoteList quotes={filtered} />
    </div>
  );
}
