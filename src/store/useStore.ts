import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ReadingStats {
  wpm: number;
  accuracy: number;
  timeElapsed: number;
  errors: number;
  totalChars: number;
}

export interface AppState {
  // Reading State
  text: string;
  title: string;
  cursorPosition: number;
  isReading: boolean;
  stats: ReadingStats;

  // Settings
  settings: {
    fontFamily: 'font-serif' | 'font-sans' | 'font-mono';
    fontSize: 'text-lg' | 'text-xl' | 'text-2xl' | 'text-3xl';
    strictMode: boolean;
    autoScroll: boolean;
    wpmCalculationMode: 'characters' | 'words';
    accuracyCalculationMode: 'characters' | 'words';
  };
  updateSettings: (settings: Partial<AppState['settings']>) => void;

  // Actions
  setText: (text: string, title?: string) => void;
  updateCursor: (pos: number) => void;
  updateStats: (stats: Partial<ReadingStats>) => void;
  resetSession: () => void;
}

export const useStore = create<AppState>()(
  persist(
    (set) => ({
      text: '',
      title: 'Untitled',
      cursorPosition: 0,
      isReading: false,
      stats: {
        wpm: 0,
        accuracy: 100,
        timeElapsed: 0,
        errors: 0,
        totalChars: 0,
      },
      settings: {
        fontFamily: 'font-serif',
        fontSize: 'text-2xl',
        strictMode: false,
        autoScroll: true,
        wpmCalculationMode: 'characters',
        accuracyCalculationMode: 'characters',
      },

      updateSettings: (newSettings) => set((state) => ({
        settings: { ...state.settings, ...newSettings }
      })),

      setText: (text, title = 'Untitled') => {
        // Normalize special characters to keyboard-friendly alternatives
        const normalizedText = text
          // Ellipsis
          .replace(/…/g, '...')
          // Smart quotes
          .replace(/[""]/g, '"')
          .replace(/['']/g, "'")
          // Dashes
          .replace(/–/g, '-')  // en dash
          .replace(/—/g, '-')  // em dash
          // Mathematical symbols
          .replace(/≈/g, '~')  // approximately
          .replace(/×/g, 'x')  // multiplication
          .replace(/÷/g, '/')  // division
          .replace(/≠/g, '!=') // not equal
          .replace(/≤/g, '<=') // less than or equal
          .replace(/≥/g, '>=') // greater than or equal
          // Other common special chars
          .replace(/•/g, '*')  // bullet point
          .replace(/°/g, ' degrees'); // degree symbol

        set({
          text: normalizedText,
          title,
          cursorPosition: 0,
          isReading: false,
          stats: { wpm: 0, accuracy: 100, timeElapsed: 0, errors: 0, totalChars: 0 }
        });
      },

      updateCursor: (pos) => set({ cursorPosition: pos }),

      updateStats: (newStats) => set((state) => ({
        stats: { ...state.stats, ...newStats }
      })),

      resetSession: () => set(() => ({
        cursorPosition: 0,
        isReading: false,
        stats: { wpm: 0, accuracy: 100, timeElapsed: 0, errors: 0, totalChars: 0 }
      })),
    }),
    {
      name: 'taptake-storage',
      partialize: (state) => ({
        text: state.text,
        title: state.title,
        cursorPosition: state.cursorPosition,
        settings: state.settings
      }),
    }
  )
);
