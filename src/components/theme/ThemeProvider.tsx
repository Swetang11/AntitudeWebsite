import { useEffect } from 'react';
import { applyTheme, resolveTheme } from '../../lib/theme';
import { useThemeStore } from '../../store/themeStore';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface ThemeProviderProps {
  children: React.ReactNode;
}

export function ThemeProvider({ children }: ThemeProviderProps) {
  const theme = useThemeStore((state) => state.theme);
  const resolvedTheme = useThemeStore((state) => state.resolvedTheme);
  const syncSystemTheme = useThemeStore((state) => state.syncSystemTheme);
  const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');

  useEffect(() => {
    const unsubscribe = useThemeStore.persist.onFinishHydration(() => {
      const { theme: storedTheme } = useThemeStore.getState();
      useThemeStore.setState({ resolvedTheme: resolveTheme(storedTheme) });
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    syncSystemTheme(prefersDark ? 'dark' : 'light');
  }, [theme, prefersDark, syncSystemTheme]);

  useEffect(() => {
    applyTheme(resolvedTheme);
  }, [resolvedTheme]);

  return <>{children}</>;
}
