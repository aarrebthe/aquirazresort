'use client';

import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

const STORAGE_KEY = 'aquirazRiviera_cookiePrefs';

export type CookiePrefs = {
  necessary: boolean;
  functional: boolean;
  performance: boolean;
  analytics: boolean;
  advertising: boolean;
  others: boolean;
};

const DEFAULT_PREFS: CookiePrefs = {
  necessary: true, functional: true, performance: true, analytics: true, advertising: true, others: true,
};

type CookieContextValue = {
  prefs: CookiePrefs;
  bannerVisible: boolean;
  settingsOpen: boolean;
  acceptAll: () => void;
  openSettings: () => void;
  closeSettings: () => void;
  togglePref: (key: keyof CookiePrefs) => void;
  savePrefs: () => void;
};

const CookieConsentContext = createContext<CookieContextValue | null>(null);

export function CookieConsentProvider({ children }: { children: ReactNode }) {
  const [prefs, setPrefs] = useState<CookiePrefs>(DEFAULT_PREFS);
  const [bannerVisible, setBannerVisible] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage is only readable client-side, post-mount
        setPrefs(JSON.parse(saved));
        setBannerVisible(false);
      } else {
        const timer = setTimeout(() => setBannerVisible(true), 1400);
        return () => clearTimeout(timer);
      }
    } catch {
      // ignore
    }
  }, []);

  const persist = (next: CookiePrefs) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const acceptAll = () => {
    setPrefs(DEFAULT_PREFS);
    setBannerVisible(false);
    setSettingsOpen(false);
    persist(DEFAULT_PREFS);
  };

  const openSettings = () => setSettingsOpen(true);
  const closeSettings = () => setSettingsOpen(false);

  const togglePref = (key: keyof CookiePrefs) => {
    if (key === 'necessary') return;
    setPrefs((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const savePrefs = () => {
    setSettingsOpen(false);
    setBannerVisible(false);
    persist(prefs);
  };

  const value = useMemo<CookieContextValue>(
    () => ({ prefs, bannerVisible: bannerVisible && !settingsOpen, settingsOpen, acceptAll, openSettings, closeSettings, togglePref, savePrefs }),
    // eslint-disable-next-line react-hooks/exhaustive-deps -- handlers close over prefs/state directly, re-created each render by design
    [prefs, bannerVisible, settingsOpen],
  );

  return <CookieConsentContext.Provider value={value}>{children}</CookieConsentContext.Provider>;
}

export function useCookieConsent() {
  const ctx = useContext(CookieConsentContext);
  if (!ctx) throw new Error('useCookieConsent must be used within a CookieConsentProvider');
  return ctx;
}
