import React, { useEffect, useRef, useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../../store/useStore';
import { ArrowLeft, Pause, Play, RotateCcw, Settings, SkipForward } from 'lucide-react';
import { SettingsPanel } from '../settings/SettingsPanel';

const Character = React.memo(({ char, status }: { char: string; status: 'typed' | 'current' | 'future' }) => {
  let className = 'transition-colors duration-100 border-b-2 border-transparent ';
  if (status === 'typed') {
    className += 'text-primary opacity-80';
  } else if (status === 'current') {
    className += 'bg-primary/20 text-primary border-primary animate-pulse';
  } else {
    className += 'text-secondary/50';
  }

  // Visual indicator for newlines
  if (char === '\n') {
    return (
      <>
        <span className={`${className} inline-block mx-1 select-none`} data-active={status === 'current'}>
          <span className="opacity-50 text-xs">↵</span>
        </span>
        <br />
      </>
    );
  }

  return <span className={className} data-active={status === 'current'}>{char}</span>;
});

export const Reader: React.FC = () => {
  const { text, cursorPosition, updateCursor, updateStats, resetSession, settings, stats } = useStore();
  const navigate = useNavigate();

  // Local state
  const [isActive, setIsActive] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [correctCharsTyped, setCorrectCharsTyped] = useState(0);
  const [totalKeystrokes, setTotalKeystrokes] = useState(0);
  const [incorrectKeystrokes, setIncorrectKeystrokes] = useState(0);

  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Memoize splitting text to prevent doing it on every render
  const chars = useMemo(() => text.split(''), [text]);

  useEffect(() => {
    if (!text) navigate('/');
  }, [text, navigate]);

  useEffect(() => {
    if (!showSettings) inputRef.current?.focus();
  }, [showSettings]);

  const handleFocus = () => {
    if (!isActive && cursorPosition < text.length && !showSettings) setIsActive(true);
    if (!showSettings) inputRef.current?.focus();
  };

  const handleSkipWord = () => {
    // Find the next space, newline, or end of text
    let nextPosition = cursorPosition;
    while (nextPosition < text.length && text[nextPosition] !== ' ' && text[nextPosition] !== '\n') {
      nextPosition++;
    }
    // Skip the space/newline too if present
    if (nextPosition < text.length) {
      nextPosition++;
    }
    updateCursor(nextPosition);

    // Check if we've reached the end
    if (nextPosition >= text.length) {
      setIsActive(false);
      navigate('/results');
    }
  };

  // Stats Calculation
  useEffect(() => {
    let interval: any;
    if (isActive && startTime) {
      interval = setInterval(() => {
        const now = Date.now();
        const timeElapsed = (now - startTime) / 1000 / 60; // in minutes

        // WPM Calculation based on mode
        let wpm = 0;
        if (timeElapsed > 0) {
          if (settings.wpmCalculationMode === 'characters') {
            // Standard: 5 characters = 1 word
            wpm = Math.round((correctCharsTyped / 5) / timeElapsed);
          } else {
            // Word-based: count actual words completed
            const completedText = text.substring(0, cursorPosition);
            const wordCount = completedText.trim().split(/\s+/).filter(w => w.length > 0).length;
            wpm = Math.round(wordCount / timeElapsed);
          }
        }

        // Accuracy Calculation based on mode
        let accuracy = 100;
        if (totalKeystrokes > 0) {
          if (settings.accuracyCalculationMode === 'characters') {
            // Character-based accuracy
            const correctKeystrokes = totalKeystrokes - incorrectKeystrokes;
            accuracy = Math.round((correctKeystrokes / totalKeystrokes) * 100);
          } else {
            // Word-based accuracy: count words with no errors


            const errorRate = incorrectKeystrokes / totalKeystrokes;
            accuracy = Math.max(0, Math.round((1 - errorRate) * 100));
          }
        }

        updateStats({
          wpm,
          timeElapsed: Math.round((now - startTime) / 1000),
          accuracy,
          errors: incorrectKeystrokes
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive, startTime, cursorPosition, correctCharsTyped, totalKeystrokes, incorrectKeystrokes, updateStats, settings.wpmCalculationMode, settings.accuracyCalculationMode, text]);

  // Auto-scroll
  useEffect(() => {
    if (!settings.autoScroll || !containerRef.current) return;

    const activeSpan = containerRef.current.querySelector('[data-active="true"]') as HTMLElement;

    if (activeSpan) {
      const container = containerRef.current;
      const spanTop = activeSpan.offsetTop;
      const scrollTop = container.scrollTop;

      // Typewriter scrolling: Keep active line approx 3rd-4th line from top (100px)
      const targetOffset = 100;

      // Calculate how far we are from the target scroll position
      const diff = spanTop - (scrollTop + targetOffset);

      // Only scroll if we've moved significantly from the target (e.g., more than 10px)
      // or if we're on a new line (diff is large)
      if (Math.abs(diff) > 20 || (diff > 0 && spanTop > scrollTop + targetOffset)) {
         container.scrollTo({
          top: spanTop - targetOffset,
          behavior: 'smooth'
        });
      }
    }
  }, [cursorPosition, settings.autoScroll]);

  const handleInput = () => {
    // Handled by onKeyDown
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (showSettings) return;

    if (!isActive && cursorPosition < text.length) {
      setIsActive(true);
      if (!startTime) setStartTime(Date.now());
    }

    const targetChar = text[cursorPosition];

    if (e.key.length > 1 && e.key !== 'Backspace' && e.key !== 'Enter') return;

    if (e.key === 'Backspace') {
      if (cursorPosition > 0) {
        updateCursor(cursorPosition - 1);
        // Note: We don't decrement counters on backspace to maintain accurate typing metrics
      }
      return;
    }

    // Count this as a keystroke (excluding backspace)
    setTotalKeystrokes(prev => prev + 1);

    const isMatch = e.key === targetChar || (e.key === 'Enter' && targetChar === '\n');

    if (isMatch) {
      // Correct keystroke
      setCorrectCharsTyped(prev => prev + 1);
      updateCursor(cursorPosition + 1);
      if (cursorPosition + 1 === text.length) {
        setIsActive(false);
        navigate('/results');
      }
    } else {
      // Incorrect keystroke
      setIncorrectKeystrokes(prev => prev + 1);
      if (settings.strictMode) {
        return;
      }
    }
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8rem)] flex flex-col gap-6 animate-fade-in" onClick={handleFocus}>
      {/* Header / Stats */}
      <div className="flex items-center justify-between bg-surface p-4 rounded-xl shadow-sm border border-transparent hover:border-primary/20 transition-colors">
        <button onClick={() => navigate('/')} className="p-2 hover:bg-bg rounded-lg transition-colors text-secondary hover:text-text">
          <ArrowLeft className="w-5 h-5" />
        </button>

        <div className="flex gap-8 font-mono text-lg">
          <div className="flex flex-col items-center">
            <span className="text-xs text-secondary uppercase tracking-wider">WPM</span>
            <span className="font-bold text-primary">{stats.wpm}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs text-secondary uppercase tracking-wider">Accuracy</span>
            <span className={`font-bold ${stats.accuracy < 95 ? 'text-error' : 'text-primary'}`}>
              {stats.accuracy}%
            </span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-xs text-secondary uppercase tracking-wider">Time</span>
            <span className="font-bold text-text">
              {Math.floor(stats.timeElapsed / 60)}:
              {(stats.timeElapsed % 60).toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        <div className="flex gap-2">
          <button onClick={() => setIsActive(!isActive)} className="p-2 hover:bg-bg rounded-lg transition-colors text-secondary hover:text-text">
            {isActive ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>
          <button
            onClick={handleSkipWord}
            disabled={!isActive || cursorPosition >= text.length}
            className="p-2 hover:bg-bg rounded-lg transition-colors text-secondary hover:text-text disabled:opacity-30 disabled:cursor-not-allowed"
            title="Skip current word"
          >
            <SkipForward className="w-5 h-5" />
          </button>
          <button onClick={resetSession} className="p-2 hover:bg-bg rounded-lg transition-colors text-secondary hover:text-text">
            <RotateCcw className="w-5 h-5" />
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setShowSettings(true); setIsActive(false); }}
            className="p-2 hover:bg-bg rounded-lg transition-colors text-secondary hover:text-text"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Text Display */}
      <div
        ref={containerRef}
        className={`
          flex-1 bg-surface p-8 rounded-xl shadow-inner overflow-y-auto relative
          leading-relaxed tracking-wide outline-none cursor-text
          ${settings.fontFamily} ${settings.fontSize}
        `}
      >
        <div className="whitespace-pre-wrap">
          {chars.map((char, index) => {
            let status: 'typed' | 'current' | 'future' = 'future';
            if (index < cursorPosition) {
              status = 'typed';
            } else if (index === cursorPosition) {
              status = 'current';
            }
            return <Character key={index} char={char} status={status} />;
          })}
        </div>

      </div>

      <input
        ref={inputRef}
        type="text"
        className="fixed opacity-0 pointer-events-none"
        style={{ top: 0, left: 0, width: '1px', height: '1px' }}
        value=""
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        autoFocus={!showSettings}
        onBlur={() => !showSettings && setIsActive(false)}
        disabled={showSettings}
      />

      {!isActive && cursorPosition === 0 && (
        <div className="text-center text-secondary animate-pulse">
          Start typing to begin...
        </div>
      )}

      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
    </div>
  );
};
