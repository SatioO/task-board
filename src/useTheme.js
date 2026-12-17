import { useLayoutEffect, useState } from 'react';

const STORAGE_KEY = 'task-board.theme';

function loadTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Storage is unavailable, so fall back to the OS setting.
  }
  const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
  return prefersDark ? 'dark' : 'light';
}

export function useTheme() {
  // Read once: the OS setting is not watched while the app is open.
  const [theme, setTheme] = useState(loadTheme);

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  function toggle() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // The choice still applies until the page is reloaded.
    }
  }

  return { theme, toggle };
}
