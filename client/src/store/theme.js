import { create } from 'zustand';

const THEME_STORAGE_KEY = 'macos_portfolio_theme';

function applyThemeToDom(theme) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (theme === 'dark') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
}

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      applyThemeToDom(saved);
      return saved;
    }
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const initial = prefersDark ? 'dark' : 'light';
    applyThemeToDom(initial);
    return initial;
  } catch {
    return 'light';
  }
}

const initialTheme = getInitialTheme();

const useThemeStore = create((set) => ({
  theme: initialTheme,
  isDark: initialTheme === 'dark',

  setTheme: (nextTheme) => {
    const normalized = nextTheme === 'dark' ? 'dark' : 'light';
    try {
      localStorage.setItem(THEME_STORAGE_KEY, normalized);
    } catch {
      // Ignore storage failures
    }
    applyThemeToDom(normalized);
    set({ theme: normalized, isDark: normalized === 'dark' });
  },

  toggleTheme: () =>
    set((state) => {
      const next = state.theme === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        // Ignore storage failures
      }
      applyThemeToDom(next);
      return { theme: next, isDark: next === 'dark' };
    }),
}));

export default useThemeStore;
