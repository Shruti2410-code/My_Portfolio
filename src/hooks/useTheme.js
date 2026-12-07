import { useEffect, useState } from 'react';
import { THEMES } from '../data/site';

const STORAGE_KEY = 'portfolio-theme';
const VALID_IDS = new Set(THEMES.map((theme) => theme.id));
const DEFAULT_THEME = THEMES[0].id; // Parchment

function readStoredTheme() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return VALID_IDS.has(saved) ? saved : DEFAULT_THEME;
  } catch {
    // Private mode or blocked storage: fall back silently.
    return DEFAULT_THEME;
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(readStoredTheme);

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer;

    // Only colour properties transition (see theme.css). Reduced motion skips it.
    if (!reduced) {
      root.classList.add('theme-animate');
      timer = window.setTimeout(() => root.classList.remove('theme-animate'), 340);
    }

    root.dataset.theme = theme;
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Saving is best-effort; the theme still applies for this visit.
    }

    // Keep the browser chrome tint in sync from the same CSS token.
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      const desk = getComputedStyle(root).getPropertyValue('--bg-editor').trim();
      if (desk) meta.setAttribute('content', desk);
    }

    return () => {
      root.classList.remove('theme-animate');
      window.clearTimeout(timer);
    };
  }, [theme]);

  // Another tab changing the theme updates this one too.
  useEffect(() => {
    const onStorage = (event) => {
      if (event.key === STORAGE_KEY && VALID_IDS.has(event.newValue)) setTheme(event.newValue);
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  return [theme, setTheme];
}
