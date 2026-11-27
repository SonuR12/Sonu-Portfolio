'use client';

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useRef,
  type ReactNode,
} from 'react';

export type Theme = 'system' | 'light' | 'dark';

type Ctx = {
  theme: Theme;
  setTheme: (t: Theme) => void;
  toggle: () => void;
  toggleWithAnimation: (x: number, y: number) => void;
  mounted: boolean;
};

const ThemeContext = createContext<Ctx | null>(null);

const KEY = 'theme';
const ORDER: Theme[] = ['system', 'light', 'dark'];

function applyTheme(theme: Theme) {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const dark = theme === 'dark' || (theme === 'system' && systemDark);
  document.documentElement.classList.toggle('dark', dark);
  document.documentElement.style.colorScheme = dark ? 'dark' : 'light';
}

function save(t: Theme) {
  try { localStorage.setItem(KEY, t); } catch {}
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<Theme>('system');
  const [mounted, setMounted] = useState(false);
  const themeRef = useRef<Theme>('system');
  const activeTransition = useRef<ViewTransition | null>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(KEY);
      if (saved === 'system' || saved === 'light' || saved === 'dark') {
        themeRef.current = saved;
        setThemeState(saved);
      }
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    applyTheme(theme);
    if (theme !== 'system') return;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => applyTheme('system');
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [theme, mounted]);

  const setTheme = useCallback((t: Theme) => {
    themeRef.current = t;
    setThemeState(t);
    applyTheme(t);
    save(t);
  }, []);

  const nextTheme = () => ORDER[(ORDER.indexOf(themeRef.current) + 1) % ORDER.length];

  const toggle = useCallback(() => setTheme(nextTheme()), [setTheme]);

  const toggleWithAnimation = useCallback(
    (x: number, y: number) => {
      const next = nextTheme();
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!document.startViewTransition || reduce) {
        setTheme(next);
        return;
      }
      try { activeTransition.current?.skipTransition(); } catch {}

      const maxR = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );
      const root = document.documentElement;
      root.style.setProperty('--vt-x', `${x}px`);
      root.style.setProperty('--vt-y', `${y}px`);
      root.style.setProperty('--vt-r', `${maxR}px`);

      const t = document.startViewTransition(() => setTheme(next));
      activeTransition.current = t;
      t.finished
        .catch(() => {})
        .finally(() => { if (activeTransition.current === t) activeTransition.current = null; });
    },
    [setTheme],
  );

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggle, toggleWithAnimation, mounted }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}
