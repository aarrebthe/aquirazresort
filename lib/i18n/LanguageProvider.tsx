'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { CONTENT, LANGS, type Lang } from './dictionaries';

const STORAGE_KEY = 'aquirazRiviera_lang';

type LanguageContextValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (typeof CONTENT)['pt'];
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>('pt');

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && LANGS.includes(saved as Lang)) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable client-side, post-mount
        setLangState(saved as Lang);
      }
    } catch {
      // localStorage unavailable — keep default
    }
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // ignore write failures
    }
  };

  const value = useMemo<LanguageContextValue>(
    () => ({ lang, setLang, t: CONTENT[lang] }),
    [lang],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLang must be used within a LanguageProvider');
  return ctx;
}
