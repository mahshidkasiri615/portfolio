'use client';

import {useEffect, useState} from 'react';
import {Moon, Sun} from 'lucide-react';
import {themeStorageKey} from '@/lib/theme';

export function ThemeToggle({label}:{label:string}) {
  const [dark,setDark] = useState(false);

  useEffect(() => {
    const preference = matchMedia('(prefers-color-scheme: dark)');
    const root = document.documentElement;
    const sync = () => setDark(root.dataset.theme ? root.dataset.theme === 'dark' : preference.matches);
    const syncStorage = (event: StorageEvent) => {
      if (event.storageArea !== localStorage || (event.key !== themeStorageKey && event.key !== null)) return;
      if (event.newValue === 'light' || event.newValue === 'dark') root.dataset.theme = event.newValue;
      else delete root.dataset.theme;
      sync();
    };
    sync();
    preference.addEventListener('change',sync);
    window.addEventListener('storage',syncStorage);
    return () => {
      preference.removeEventListener('change',sync);
      window.removeEventListener('storage',syncStorage);
    };
  },[]);

  function toggle() {
    const root = document.documentElement;
    const isDark = root.dataset.theme ? root.dataset.theme === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches;
    const next = isDark ? 'light' : 'dark';
    root.dataset.theme = next;
    setDark(next === 'dark');
    try { localStorage.setItem(themeStorageKey,next); } catch {}
  }

  return <button type="button" className="theme-toggle" aria-label={label} aria-pressed={dark} title={label} onClick={toggle}>
    <Sun size={17} strokeWidth={1.6} className="theme-sun" aria-hidden="true"/>
    <Moon size={17} strokeWidth={1.6} className="theme-moon" aria-hidden="true"/>
  </button>;
}
