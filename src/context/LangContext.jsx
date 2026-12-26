import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../data/translations';

const LangContext = createContext({
  lang: 'en',
  toggleLang: () => {},
  setLang: () => {},
  t: TRANSLATIONS.en,
});

const LANG_KEY = 'wedding-lang-v1';

export function LangProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'ta' || saved === 'en') return saved;
    } catch {}
    return 'en';
  });

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {}
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'ta' : 'en'));
  const t = TRANSLATIONS[lang] || TRANSLATIONS.en;

  return (
    <LangContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LangContext.Provider>
  );
}

export function useLang() {
  return useContext(LangContext);
}
