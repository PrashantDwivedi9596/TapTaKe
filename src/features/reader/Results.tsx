import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { RotateCcw, Home, Trophy } from 'lucide-react';

export const Results: React.FC = () => {
  const { stats, title, resetSession } = useStore();
  const navigate = useNavigate();

  const handleRestart = () => {
    resetSession();
    navigate('/read');
  };

  const handleHome = () => {
    resetSession();
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto min-h-[80vh] flex flex-col items-center justify-center gap-8 animate-fade-in">
      <div className="text-center space-y-2">
        <div className="inline-flex p-4 bg-primary/10 rounded-full text-primary mb-4">
          <Trophy className="w-12 h-12" />
        </div>
        <h2 className="text-4xl font-bold text-text">Session Complete!</h2>
        <p className="text-xl text-secondary">{title}</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
        <div className="bg-surface p-6 rounded-xl text-center border border-transparent hover:border-primary/20 transition-colors">
          <div className="text-3xl font-bold text-primary mb-1">{stats.wpm}</div>
          <div className="text-xs text-secondary uppercase tracking-wider">WPM</div>
        </div>
        <div className="bg-surface p-6 rounded-xl text-center border border-transparent hover:border-primary/20 transition-colors">
          <div className={`text-3xl font-bold mb-1 ${stats.accuracy >= 95 ? 'text-primary' : 'text-error'}`}>
            {stats.accuracy}%
          </div>
          <div className="text-xs text-secondary uppercase tracking-wider">Accuracy</div>
        </div>
        <div className="bg-surface p-6 rounded-xl text-center border border-transparent hover:border-primary/20 transition-colors">
          <div className="text-3xl font-bold text-text mb-1">
            {Math.floor(stats.timeElapsed / 60)}:{(stats.timeElapsed % 60).toString().padStart(2, '0')}
          </div>
          <div className="text-xs text-secondary uppercase tracking-wider">Time</div>
        </div>
        <div className="bg-surface p-6 rounded-xl text-center border border-transparent hover:border-primary/20 transition-colors">
          <div className="text-3xl font-bold text-error mb-1">{stats.errors}</div>
          <div className="text-xs text-secondary uppercase tracking-wider">Errors</div>
        </div>
      </div>

      <div className="flex gap-4 w-full max-w-md mt-8">
        <button
          onClick={handleHome}
          className="flex-1 flex items-center justify-center gap-2 p-4 rounded-xl border border-secondary/30 text-secondary hover:text-text hover:border-primary hover:bg-surface transition-all"
        >
          <Home className="w-5 h-5" />
          Home
        </button>
        <button
          onClick={handleRestart}
          className="flex-1 flex items-center justify-center gap-2 p-4 rounded-xl bg-primary text-bg font-bold hover:opacity-90 transition-all"
        >
          <RotateCcw className="w-5 h-5" />
          Read Again
        </button>
      </div>

      {/* Placeholder for Next Chapter */}
      <div className="text-secondary text-sm">
        Next Chapter feature coming soon...
      </div>
    </div>
  );
};
