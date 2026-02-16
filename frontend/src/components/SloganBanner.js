/**
 * SLOGAN BANNER COMPONENT
 * =======================
 * Rotating banner at the top that cycles through fun slogans.
 * Uses Tailwind animate-pulse and animate-bounce for a lively feel.
 * Slogans change every 4 seconds; current slogan gets a bounce/pulse animation.
 */
import React, { useState, useEffect } from "react";
import { SLOGANS } from "../utils/banners";

const ROTATE_INTERVAL_MS = 4000;

export default function SloganBanner() {
  const [index, setIndex] = useState(0);

  // Rotate to next slogan every ROTATE_INTERVAL_MS
  useEffect(() => {
    const id = setInterval(() => {
      setIndex((i) => (i + 1) % SLOGANS.length);
    }, ROTATE_INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  const slogan = SLOGANS[index];

  return (
    <div className="bg-strike-orange/90 dark:bg-amber-800 text-white text-center py-2 px-4 border-b border-amber-700/30 dark:border-amber-900">
      {/* animate-pulse for a soft glow; animate-bounce for a bouncy feel - we use both by wrapping */}
      <p className="font-semibold text-sm md:text-base animate-pulse">
        <span className="inline-block animate-bounce" style={{ animationDuration: "2s" }}>
          {slogan}
        </span>
      </p>
    </div>
  );
}
