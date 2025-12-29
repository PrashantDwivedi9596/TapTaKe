import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { Play } from 'lucide-react';

export const PasteInput: React.FC = () => {
  const [input, setInput] = useState('');
  const setText = useStore((state) => state.setText);
  const navigate = useNavigate();

  const handleStart = () => {
    if (!input.trim()) return;
    setText(input, 'Custom Text');
    navigate('/read');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-bold text-text">Paste Text</h2>
      </div>

      <div className="bg-surface p-6 rounded-xl shadow-sm border border-transparent focus-within:border-primary transition-colors">
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Paste your text here..."
          className="w-full h-96 bg-transparent resize-none focus:outline-none text-text placeholder-secondary leading-relaxed"
        />
      </div>

      <div className="flex justify-end">
        <button
          onClick={handleStart}
          disabled={!input.trim()}
          className="flex items-center gap-2 bg-primary text-bg px-6 py-3 rounded-lg font-bold hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          <Play className="w-5 h-5" />
          Start Reading
        </button>
      </div>
    </div>
  );
};
