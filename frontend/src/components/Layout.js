/**
 * LAYOUT COMPONENT
 * ================
 * Wraps every page with a consistent header and optional footer.
 * Header: app title, Create Post link (Desi: "Apna Masla Bataye ✏️"), Night Mode toggle.
 * Below header: rotating slogan banner (SloganBanner).
 */
import React from "react";
import { Link } from "react-router-dom";
import { useDarkMode } from "../hooks/useDarkMode";
import SloganBanner from "./SloganBanner";

export default function Layout({ children }) {
  const { isDark, toggle } = useDarkMode();

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header: sticky at top, bright colors, dark mode aware */}
      <header className="sticky top-0 z-50 bg-strike-yellow dark:bg-amber-900 text-stone-900 dark:text-amber-100 shadow-lg transition-colors duration-300">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <Link to="/" className="font-bold text-xl hover:opacity-90 transition">
            ⚡ Strike Management System
          </Link>
          <nav className="flex items-center gap-4">
            {/* Desi label for Create Post button */}
            <Link
              to="/create"
              className="px-4 py-2 rounded-lg bg-strike-orange dark:bg-amber-700 text-white font-medium hover:opacity-90 transition"
            >
              Apna Masla Bataye ✏️
            </Link>
            {/* Night mode toggle: sun/moon icon */}
            <button
              onClick={toggle}
              className="p-2 rounded-lg bg-white/20 dark:bg-black/20 hover:bg-white/30 transition"
              aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            >
              {isDark ? "☀️" : "🌙"}
            </button>
          </nav>
        </div>
      </header>

      {/* Rotating slogan banner: fun slogans with pulse + bounce animation */}
      <SloganBanner />

      {/* Main content area - grows to fill space */}
      <main className="flex-1 container mx-auto px-4 py-6">{children}</main>

      {/* Simple footer */}
      <footer className="py-4 text-center text-sm text-stone-500 dark:text-stone-400">
        Anonymous • No login required • For fun & learning
      </footer>
    </div>
  );
}
