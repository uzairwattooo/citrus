"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeToggle() {
  function toggleTheme() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("citrus-theme", next);
    } catch {
      // The choice still applies for this page when storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggleTheme}
      aria-label="Toggle light and dark appearance"
      title="Toggle light and dark appearance"
    >
      <Moon size={17} className="theme-icon-light" aria-hidden="true" />
      <Sun size={17} className="theme-icon-dark" aria-hidden="true" />
    </button>
  );
}
