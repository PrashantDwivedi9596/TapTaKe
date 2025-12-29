import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { Moon, Sun, BookOpen } from 'lucide-react';

export const Layout: React.FC = () => {
  const { theme, setThemeId } = useTheme();

  const toggleTheme = () => {
    // Simple toggle for MVP, later a full picker
    setThemeId(theme.id === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="min-h-screen bg-bg text-text transition-colors duration-300 font-sans">
      <header className="fixed top-0 left-0 right-0 h-16 border-b border-surface bg-bg/80 backdrop-blur-md z-50 flex items-center justify-between px-6">
        <Link to="/" className="flex items-center gap-2 text-xl font-bold text-primary hover:opacity-80 transition-opacity">
          <BookOpen className="w-6 h-6" />
          <span>TapTaKe</span>
        </Link>

        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-full hover:bg-surface text-secondary hover:text-text transition-colors"
            aria-label="Toggle Theme"
          >
            {theme.id === 'dark' ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
        </div>
      </header>

      <main className="pt-20 px-6 pb-10 max-w-5xl mx-auto">
        <Outlet />
      </main>
    </div>
  );
};
