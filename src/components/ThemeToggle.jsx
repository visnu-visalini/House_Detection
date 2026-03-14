import React from 'react';
import { MoonStar, SunMedium } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ThemeToggle() {
  const { state, actions } = useApp();
  const isDark = state.theme === 'dark';

  return (
    <button
      type="button"
      onClick={actions.toggleTheme}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--bg-soft)] text-[var(--text)] transition hover:border-accent/40 hover:text-accent"
      aria-label="Toggle theme"
    >
      {isDark ? <SunMedium size={18} /> : <MoonStar size={18} />}
    </button>
  );
}
