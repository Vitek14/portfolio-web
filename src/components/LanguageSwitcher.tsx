import { useTranslation } from 'react-i18next';

import { SUPPORTED_LANGUAGES, type Language } from '@/data/profile';

const LABELS: Record<Language, string> = {
  en: 'EN',
  ru: 'RU',
};

/**
 * "EN | RU" language switcher. The choice is persisted in localStorage by the
 * i18n setup and reflected on `<html lang>`.
 */
export function LanguageSwitcher(): JSX.Element {
  const { i18n, t } = useTranslation();

  const current = (i18n.resolvedLanguage ?? i18n.language ?? 'en').split('-')[0] as Language;

  const handleChange = (language: Language) => {
    if (language !== current) {
      void i18n.changeLanguage(language);
    }
  };

  return (
    <div
      className="inline-flex items-center rounded-lg border border-ink-200 bg-surface p-0.5 dark:border-ink-700 dark:bg-ink-900"
      role="group"
      aria-label={t('meta.switchLabel')}
    >
      {SUPPORTED_LANGUAGES.map((language, index) => {
        const isActive = language === current;
        return (
          <span key={language} className="flex items-center">
            {index > 0 && (
              <span aria-hidden="true" className="text-ink-300 dark:text-ink-600">
                |
              </span>
            )}
            <button
              type="button"
              onClick={() => handleChange(language)}
              aria-pressed={isActive}
              lang={language}
              className={`rounded-md px-2.5 py-1 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                isActive
                  ? 'bg-accent-600 text-white'
                  : 'text-ink-500 hover:bg-ink-100 hover:text-ink-800 dark:text-ink-400 dark:hover:bg-ink-800 dark:hover:text-ink-100'
              }`}
            >
              {LABELS[language]}
            </button>
          </span>
        );
      })}
    </div>
  );
}

export default LanguageSwitcher;
