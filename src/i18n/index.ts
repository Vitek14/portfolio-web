import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import ru from './locales/ru.json';
import { DEFAULT_LANGUAGE, SUPPORTED_LANGUAGES, type Language } from '@/data/profile';

export const LANGUAGE_STORAGE_KEY = 'portfolio-language';

export const resources = {
  en: { translation: en },
  ru: { translation: ru },
} as const;

function isLanguage(value: string | null): value is Language {
  return !!value && (SUPPORTED_LANGUAGES as readonly string[]).includes(value);
}

/** Reads the persisted language, falling back to the default (EN). */
export function getStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
    return isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
  } catch {
    return DEFAULT_LANGUAGE;
  }
}

/** Keeps `<html lang>` in sync with the active language. */
function syncDocumentLanguage(language: Language): void {
  document.documentElement.lang = language;
}

void i18n.use(initReactI18next).init({
  resources,
  lng: getStoredLanguage(),
  fallbackLng: DEFAULT_LANGUAGE,
  supportedLngs: [...SUPPORTED_LANGUAGES],
  interpolation: {
    escapeValue: false,
  },
  react: {
    useSuspense: false,
  },
});

syncDocumentLanguage(i18n.language as Language);

i18n.on('languageChanged', (language: string) => {
  if (!isLanguage(language)) return;
  try {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    /* storage unavailable — the choice simply will not persist. */
  }
  syncDocumentLanguage(language);
});

export default i18n;
