/**
 * DARK MODE HOOK
 * ==============
 * Persist dark mode preference in localStorage and toggle the "dark" class
 * on the document root so Tailwind's dark: variants apply.
 */
import { useState, useEffect } from "react";

const STORAGE_KEY = "strike-dark-mode";

export function useDarkMode() {
  const [isDark, setIsDark] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored !== null) return stored === "true";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add("dark");
      localStorage.setItem(STORAGE_KEY, "true");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem(STORAGE_KEY, "false");
    }
  }, [isDark]);

  const toggle = () => setIsDark((prev) => !prev);
  return { isDark, toggle };
}
