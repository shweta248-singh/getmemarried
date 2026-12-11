import { createContext, useContext, useEffect, useState } from 'react';
import { LANGUAGES, TRANSLATIONS } from '../data/translations';

const LanguageContext = createContext(null);
const LANG_STORAGE_KEY = 'gmm_language';
const ALLOWED_LANGS = ['en', 'hi'];

function normalizeLanguage(code) {
  return ALLOWED_LANGS.includes(code) ? code : 'en';
}

function getInitialLanguage() {
  try {
    const saved = localStorage.getItem(LANG_STORAGE_KEY);
    return normalizeLanguage(saved);
  } catch {
    // Ignore storage access issues
  }
  return 'en';
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage);

  const setLanguage = (nextLang) => {
    setLanguageState(normalizeLanguage(nextLang));
  };

  useEffect(() => {
    const safeLang = normalizeLanguage(language);
    document.documentElement.lang = safeLang;
    try {
      localStorage.setItem(LANG_STORAGE_KEY, safeLang);
    } catch {
      // Ignore storage access issues
    }
  }, [language]);

  const t = TRANSLATIONS[language] || TRANSLATIONS.en;

  return (
    <LanguageContext.Provider value={{ language, setLanguage, languages: LANGUAGES, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return ctx;
}
