'use client';

import { useTheme } from './use-theme';

export function ThemeSwitch() {
  const { isDark, setDark } = useTheme();

  return (
    <label className="inline-flex min-h-11 cursor-pointer items-center gap-2 px-2 text-sm font-semibold">
      <input
        type="checkbox"
        role="switch"
        checked={isDark}
        onChange={(event) => setDark(event.target.checked)}
        className="peer sr-only"
      />
      <span
        aria-hidden="true"
        className="peer-checked:bg-sun peer-checked:after:bg-navy relative h-6 w-11 rounded-full bg-white/30 peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-white after:absolute after:top-0.5 after:left-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5"
      />
      <span>Mode sombre</span>
    </label>
  );
}
