'use client';

import { Sun, Moon, Monitor } from 'lucide-react';
import { useTheme } from './theme-provider';

const labels = { system: 'System', light: 'Light', dark: 'Dark' } as const;
const next   = { system: 'light', light: 'dark', dark: 'system' } as const;

export function ThemeToggle() {
  const { theme, toggleWithAnimation, mounted } = useTheme();
  const current = mounted ? theme : 'system';

  const iconCls = (active: boolean, hide: string) =>
    `absolute inset-0 flex items-center justify-center transition-all duration-300 ${
      active ? 'scale-100 rotate-0' : `scale-0 ${hide}`
    }`;

  return (
    <button
      type="button"
      onClick={(e) => toggleWithAnimation(e.clientX, e.clientY)}
      aria-label={`${labels[current]} theme — click for ${next[current]}`}
      title={`${labels[current]} theme`}
      tabIndex={mounted ? 0 : -1}
      className={`
        relative inline-flex shrink-0 items-center justify-center
        appearance-none p-0 m-0 leading-none align-middle
        cursor-pointer w-8 h-8 min-w-8 min-h-8 rounded-full
        backdrop-blur-sm border border-violet-200 dark:border-violet-700
        hover:bg-violet-50 dark:hover:bg-violet-900/50
        transition-all duration-200
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500/50
        ${mounted ? 'opacity-100' : 'pointer-events-none opacity-0'}
      `} >
      <div className={iconCls(current === 'system', 'rotate-180')}>
        <Monitor size={16} className="text-violet-600 dark:text-violet-400" />
      </div>
      <div className={iconCls(current === 'light', 'rotate-180')}>
        <Sun size={16} className="text-violet-600" />
      </div>
      <div className={iconCls(current === 'dark', '-rotate-180')}>
        <Moon size={16} className="text-violet-400" />
      </div>

      <span className="sr-only">Toggle theme</span>
    </button>
  );
}

export { ThemeToggle as NavThemeToggle };
