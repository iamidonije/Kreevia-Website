import { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import {
  Language,
  LANGUAGES,
  LanguageOption,
  SiteCopy,
  SUPPORTED_LANGUAGES,
  TRANSLATIONS,
} from './translations';

interface LanguageContextValue {
  language: Language;
  currentLanguageOption: LanguageOption;
  languages: LanguageOption[];
  setLanguage: (lang: Language) => void;
  t: SiteCopy;
}

const STORAGE_KEY = 'kreevia_lang';

function isSupportedLanguage(value: string | null): value is Language {
  return value !== null && SUPPORTED_LANGUAGES.includes(value as Language);
}

function resolveInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'en';
  const params = new URLSearchParams(window.location.search);
  const queryLang = params.get('lang');
  if (isSupportedLanguage(queryLang)) {
    return queryLang;
  }
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isSupportedLanguage(saved)) {
      return saved;
    }
  } catch {
    // Ignore storage access restrictions
  }
  return 'en';
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(resolveInitialLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // Ignore storage access restrictions
    }
  }, [language]);

  const setLanguage = (nextLang: Language) => {
    setLanguageState(nextLang);
    if (typeof window !== 'undefined') {
      const url = new URL(window.location.href);
      if (nextLang === 'en') {
        url.searchParams.delete('lang');
      } else {
        url.searchParams.set('lang', nextLang);
      }
      window.history.replaceState({}, '', url.toString());
    }
  };

  const currentLanguageOption =
    LANGUAGES.find((opt) => opt.code === language) ?? LANGUAGES[0];

  return (
    <LanguageContext.Provider
      value={{
        language,
        currentLanguageOption,
        languages: LANGUAGES,
        setLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
