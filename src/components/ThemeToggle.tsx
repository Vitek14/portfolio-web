import { Moon, Sun } from 'lucide-react';
import { useTranslation } from 'react-i18next';

import { useTheme } from '@/hooks/useTheme';

/**
 * Light / dark theme toggle. The preference is persisted in localStorage.
 */
export function ThemeToggle(): JSX.Element {
  const { theme, toggleTheme } = useTheme();
  const { t } = useTranslation();

  const isDark = theme === 'dark';
  const label = isDark ? t('a11y.themeLight') : t('a11y.themeDark');

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`${t('a11y.toggleTheme')} — ${label}`}
      title={label}
      className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-ink-200 bg-surface text-ink-600 transition-colors duration-200 hover:border-accent-300 hover:text-accent-700 dark:border-ink-700 dark:bg-ink-900 dark:text-ink-300 dark:hover:border-accent-600 dark:hover:text-white"
    >
      {isDark ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
    </button>
  );
}

export default ThemeToggle;
