import React, { createContext, useContext, useEffect, useState } from 'react';
import { DEFAULT_THEME, themes } from '../utils/theme';
import type { Theme, ThemeId } from '../utils/theme';

interface ThemeContextType {
  theme: Theme;
  setThemeId: (id: ThemeId) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [themeId, setThemeIdState] = useState<ThemeId>(() => {
    const saved = localStorage.getItem('taptake-theme');
    return (saved as ThemeId) || DEFAULT_THEME;
  });

  const theme = themes[themeId];

  const setThemeId = (id: ThemeId) => {
    setThemeIdState(id);
    localStorage.setItem('taptake-theme', id);
  };

  useEffect(() => {
    const root = document.documentElement;
    const colors = theme.colors;

    root.style.setProperty('--bg-color', colors.background);
    root.style.setProperty('--text-color', colors.text);
    root.style.setProperty('--primary-color', colors.primary);
    root.style.setProperty('--secondary-color', colors.secondary);
    root.style.setProperty('--accent-color', colors.accent);
    root.style.setProperty('--error-color', colors.error);
    root.style.setProperty('--surface-color', colors.surface);
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, setThemeId }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
