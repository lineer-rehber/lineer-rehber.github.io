import { useEffect, useState } from 'react';
import type { Language } from '../types/curriculum';

const STORAGE_KEY = 'lineer-rehber-lang';

const TITLES: Record<Language, string> = {
  tr: 'Lineer Rehber — Etkileşimli Lineer Cebir Çalışma Rehberi',
  en: 'Linear Guide (Lineer Rehber) — Interactive Linear Algebra Study Guide',
};

function readInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'tr') {
      return saved;
    }
  } catch {
    // localStorage may be blocked in restricted contexts
  }
  return 'tr';
}

function applyLanguage(lang: Language) {
  document.documentElement.lang = lang;
  document.title = TITLES[lang];
}

export function useLanguage() {
  const [lang, setLang] = useState<Language>(() => readInitialLanguage());

  useEffect(() => {
    applyLanguage(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Ignore write failures
    }
  }, [lang]);

  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && (event.newValue === 'tr' || event.newValue === 'en')) {
        setLang(event.newValue);
        applyLanguage(event.newValue);
      }
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'tr' ? 'en' : 'tr'));
  };

  return { lang, setLang, toggleLanguage };
}
