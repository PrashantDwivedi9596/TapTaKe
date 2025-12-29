export type ThemeId = 'dark' | 'light' | 'sepia' | 'midnight' | 'amoled';

export interface Theme {
  id: ThemeId;
  name: string;
  colors: {
    background: string;
    text: string;
    primary: string; // Main highlight/brand color
    secondary: string; // Muted text
    accent: string; // Cursor, active elements
    error: string;
    surface: string; // Cards, panels
  };
}

export const themes: Record<ThemeId, Theme> = {
  dark: {
    id: 'dark',
    name: 'Dark',
    colors: {
      background: '#18181b', // Zinc 900
      text: '#e4e4e7', // Zinc 200
      primary: '#fbbf24', // Amber 400
      secondary: '#a1a1aa', // Zinc 400
      accent: '#fbbf24',
      error: '#ef4444',
      surface: '#27272a', // Zinc 800
    },
  },
  light: {
    id: 'light',
    name: 'Light',
    colors: {
      background: '#ffffff',
      text: '#18181b',
      primary: '#d97706', // Amber 600
      secondary: '#71717a',
      accent: '#d97706',
      error: '#dc2626',
      surface: '#f4f4f5', // Zinc 100
    },
  },
  sepia: {
    id: 'sepia',
    name: 'Sepia',
    colors: {
      background: '#fdf6e3',
      text: '#5b4636',
      primary: '#b58900',
      secondary: '#93a1a1',
      accent: '#b58900',
      error: '#dc322f',
      surface: '#eee8d5',
    },
  },
  midnight: {
    id: 'midnight',
    name: 'Midnight Blue',
    colors: {
      background: '#0f172a', // Slate 900
      text: '#e2e8f0', // Slate 200
      primary: '#38bdf8', // Sky 400
      secondary: '#94a3b8',
      accent: '#38bdf8',
      error: '#f87171',
      surface: '#1e293b', // Slate 800
    },
  },
  amoled: {
    id: 'amoled',
    name: 'AMOLED Black',
    colors: {
      background: '#000000',
      text: '#e5e5e5',
      primary: '#22c55e', // Green 500
      secondary: '#a3a3a3',
      accent: '#22c55e',
      error: '#ef4444',
      surface: '#171717', // Neutral 900
    },
  },
};

export const DEFAULT_THEME: ThemeId = 'dark';
