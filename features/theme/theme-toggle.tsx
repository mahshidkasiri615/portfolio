'use client';

import {useEffect, useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import {themeStorageKey} from './theme';

export function ThemeToggle({label}: {label: string}) {
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;
    const sync = () => {
      // Changing locale can update the root element without rerunning the setup script.
      if (!root.dataset.theme) {
        try {
          const saved = localStorage.getItem(themeStorageKey);
          if (saved === 'light' || saved === 'dark') root.dataset.theme = saved;
        } catch {}
      }
      setDark(root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches);
    };
    const observer = new MutationObserver(sync);
    observer.observe(root, {attributes: true, attributeFilter: ['data-theme']});
    const syncStorage = (event: StorageEvent) => {
      if (event.storageArea !== localStorage || (event.key !== themeStorageKey && event.key !== null)) return;
      if (event.newValue === 'light' || event.newValue === 'dark') root.dataset.theme = event.newValue;
      else delete root.dataset.theme;
    };
    sync();
    preference.addEventListener('change', sync);
    window.addEventListener('storage', syncStorage);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', sync);
      window.removeEventListener('storage', syncStorage);
    };
  }, []);

  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme
      ? root.dataset.theme === 'dark'
      : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = isDark ? 'light' : 'dark';
    root.dataset.theme = next;
    try {
      localStorage.setItem(themeStorageKey, next);
    } catch {}
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      aria-pressed={dark}
      title={label}
      onClick={toggle}
    >
      <Sun size={17} strokeWidth={1.6} className="theme-sun" aria-hidden="true" />
      <Moon size={17} strokeWidth={1.6} className="theme-moon" aria-hidden="true" />
    </button>
  );
}
