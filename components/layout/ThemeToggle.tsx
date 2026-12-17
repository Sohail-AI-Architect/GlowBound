"use client";

import { useTheme } from "./ThemeProvider";

/** Accessible theme toggle; icon swaps after mount to avoid hydration mismatch. */
export function ThemeToggle() {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = !mounted || theme === "dark";
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="inline-flex h-9 items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 text-xs font-medium text-slate-200 transition hover:bg-white/[0.08] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-300"
      title={isDark ? "Light mode" : "Dark mode"}
    >
      <span aria-hidden="true" className="text-sm leading-none">{isDark ? "☀" : "☾"}</span>
      <span className="hidden sm:inline">{isDark ? "Light" : "Dark"}</span>
    </button>
  );
}
