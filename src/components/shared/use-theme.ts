'use client';

import { useSyncExternalStore } from 'react';

const KEY = 'theme';
const CHANGE = 'theme:change';

const apply = (dark: boolean) => {
  document.documentElement.classList.toggle('dark', dark);
  window.dispatchEvent(new Event(CHANGE));
};

function hasChoice(): boolean {
  try {
    return localStorage.getItem(KEY) !== null;
  } catch {
    return false;
  }
}

function subscribe(onChange: () => void) {
  const media = window.matchMedia('(prefers-color-scheme: dark)');
  const followDevice = () => {
    if (!hasChoice()) apply(media.matches);
  };
  window.addEventListener(CHANGE, onChange);
  media.addEventListener('change', followDevice);
  return () => {
    window.removeEventListener(CHANGE, onChange);
    media.removeEventListener('change', followDevice);
  };
}

export function useTheme() {
  const isDark = useSyncExternalStore(
    subscribe,
    () => document.documentElement.classList.contains('dark'),
    () => false,
  );

  function setDark(dark: boolean) {
    try {
      localStorage.setItem(KEY, dark ? 'dark' : 'light');
    } catch {
      // Storage is blocked: the choice lasts for this page only.
    }
    apply(dark);
  }

  return { isDark, setDark };
}
