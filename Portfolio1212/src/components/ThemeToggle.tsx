"use client";

import { useEffect, useState } from "react";
import { Sun, Moon } from "lucide-react";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Determine initial theme from HTML class (set by head script) or localStorage / matchMedia
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);

    if (nextTheme === "dark") {
      document.documentElement.classList.add("dark");
      try {
        localStorage.setItem("theme", "dark");
      } catch {
        // Ignore localStorage errors (e.g. private browsing mode)
      }
    } else {
      document.documentElement.classList.remove("dark");
      try {
        localStorage.setItem("theme", "light");
      } catch {
        // Ignore localStorage errors
      }
    }
  };

  // Prevent layout shift during SSR hydration
  if (!mounted) {
    return (
      <button
        type="button"
        className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-main)] shadow-sm focus-ring opacity-70"
        aria-label="Toggle visual theme"
        disabled
      >
        <span className="w-5 h-5" />
      </button>
    );
  }

  const isDark = theme === "dark";
  const actionLabel = isDark ? "Switch to light theme" : "Switch to dark theme";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="relative inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-main)] hover:bg-[var(--bg-surface-hover)] hover:border-[var(--border-active)] shadow-sm transition-colors duration-200 focus-ring cursor-pointer"
      aria-label={actionLabel}
      title={actionLabel}
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 motion-safe:transition-transform motion-safe:hover:rotate-45" aria-hidden="true" />
      ) : (
        <Moon className="w-5 h-5 text-[var(--accent-forest)] motion-safe:transition-transform motion-safe:hover:-rotate-12" aria-hidden="true" />
      )}
      <span className="sr-only">{actionLabel}</span>
    </button>
  );
}
