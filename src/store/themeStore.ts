import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { getNextTheme, getSystemTheme, resolveTheme, type ResolvedTheme, type Theme } from '../lib/theme';

interface ThemeState {
  theme: Theme;
  resolvedTheme: ResolvedTheme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
  syncSystemTheme: (systemTheme: ResolvedTheme) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      resolvedTheme: getSystemTheme(),
      setTheme: (theme) => set({ theme, resolvedTheme: resolveTheme(theme) }),
      toggleTheme: () => {
        const { theme, resolvedTheme } = get();
        const nextTheme = getNextTheme(theme, resolvedTheme);
        set({ theme: nextTheme, resolvedTheme: resolveTheme(nextTheme) });
      },
      syncSystemTheme: (systemTheme) => {
        const { theme } = get();
        if (theme === 'system') {
          set({ resolvedTheme: systemTheme });
        }
      },
    }),
    {
      name: 'theme-storage',
      partialize: (state) => ({ theme: state.theme }),
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.resolvedTheme = resolveTheme(state.theme);
        }
      },
    }
  )
);

export type { Theme, ResolvedTheme };
