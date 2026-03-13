import { Link, Outlet } from 'react-router-dom';

export default function Layout() {
  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-primary)' }}>
      <header className="border-b border-gray-800 px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold no-underline" style={{ color: 'var(--btc-orange)' }}>
          ₿ Satoshi Quotes
        </Link>
        <nav className="flex gap-4 text-sm">
          <Link to="/browse" className="text-gray-400 hover:text-white">Browse</Link>
          <Link to="/daily" className="text-gray-400 hover:text-white">Daily</Link>
          <Link to="/timeline" className="text-gray-400 hover:text-white">Timeline</Link>
          <Link to="/quiz" className="text-gray-400 hover:text-white" style={{ color: 'var(--nostr-purple)' }}>Quiz</Link>
          <Link to="/about" className="text-gray-400 hover:text-white">About</Link>
        </nav>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-gray-800 px-6 py-4 text-center text-sm text-gray-600">
        Data sourced from the{' '}
        <a href="https://satoshi.nakamotoinstitute.org/" target="_blank" rel="noopener noreferrer">
          Satoshi Nakamoto Institute
        </a>
      </footer>
    </div>
  );
}
