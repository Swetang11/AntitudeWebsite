import { Monitor, Moon, Sun } from 'lucide-react';
import { cn } from '../../utils/cn';
import { useTheme } from '../../hooks/useTheme';
import type { Theme } from '../../lib/theme';

interface ThemeToggleProps {
  className?: string;
  showLabel?: boolean;
  size?: 'sm' | 'md';
}

const themeLabels: Record<Theme, string> = {
  light: 'Light',
  dark: 'Dark',
  system: 'System',
};

export function ThemeToggle({ className, showLabel = false, size = 'md' }: ThemeToggleProps) {
  const { theme, resolvedTheme, setTheme, toggleTheme } = useTheme();

  const iconSize = size === 'sm' ? 'h-4 w-4' : 'h-5 w-5';
  const buttonSize = size === 'sm' ? 'p-1.5' : 'p-2';

  if (showLabel) {
    return (
      <div className={cn('flex items-center gap-1 rounded-xl bg-secondary-100 p-1 dark:bg-secondary-800', className)}>
        {(['light', 'dark', 'system'] as const).map((option) => {
          const Icon = option === 'light' ? Sun : option === 'dark' ? Moon : Monitor;
          const isActive = theme === option;

          return (
            <button
              key={option}
              type="button"
              onClick={() => setTheme(option)}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-colors',
                isActive
                  ? 'bg-white text-secondary-900 shadow-sm dark:bg-secondary-700 dark:text-white'
                  : 'text-secondary-500 hover:text-secondary-700 dark:text-secondary-400 dark:hover:text-secondary-200'
              )}
              aria-label={`Use ${themeLabels[option]} theme`}
              aria-pressed={isActive}
            >
              <Icon className={iconSize} />
              {themeLabels[option]}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className={cn(
        buttonSize,
        'rounded-lg text-secondary-600 transition-colors hover:bg-secondary-100 hover:text-secondary-900 dark:text-secondary-400 dark:hover:bg-secondary-800 dark:hover:text-white',
        className
      )}
      aria-label={resolvedTheme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {resolvedTheme === 'dark' ? <Sun className={iconSize} /> : <Moon className={iconSize} />}
    </button>
  );
}
