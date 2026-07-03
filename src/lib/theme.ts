export type Theme = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'theme-storage';

export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

export function resolveTheme(theme: Theme, systemTheme: ResolvedTheme = getSystemTheme()): ResolvedTheme {
  return theme === 'system' ? systemTheme : theme;
}

export function getStoredTheme(): Theme {
  if (typeof window === 'undefined') return 'system';

  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY);
    if (!stored) return 'system';

    const parsed = JSON.parse(stored) as { state?: { theme?: Theme } };
    const theme = parsed?.state?.theme;
    if (theme === 'light' || theme === 'dark' || theme === 'system') return theme;
  } catch {
    // Ignore malformed storage
  }

  return 'system';
}

export function applyTheme(resolved: ResolvedTheme): void {
  const root = document.documentElement;
  root.classList.remove('light', 'dark');
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
  root.dataset.theme = resolved;
}

export function getNextTheme(current: Theme, resolved: ResolvedTheme): Theme {
  if (current === 'system') {
    return resolved === 'dark' ? 'light' : 'dark';
  }
  return current === 'dark' ? 'light' : 'dark';
}
