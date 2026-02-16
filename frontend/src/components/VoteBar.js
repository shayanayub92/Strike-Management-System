/**
 * VOTE BAR COMPONENT
 * ===================
 * Shows Haan % and Nahi % as a two-segment horizontal bar (Desi labels).
 * Width updates animate via CSS transition (duration-500). Green = Haan, pink = Nahi.
 */
import React from "react";

export default function VoteBar({ yesPercentage = 0, noPercentage = 0, totalVotes = 0 }) {
  const yes = Math.round(Number(yesPercentage) * 10) / 10;
  const no = Math.round(Number(noPercentage) * 10) / 10;

  return (
    <div className="w-full">
      <div className="h-6 rounded-full overflow-hidden bg-stone-200 dark:bg-stone-700 flex animate-fade-in">
        <div
          className="h-full bg-strike-green dark:bg-green-600 flex items-center justify-end pr-1 min-w-0 transition-[width] duration-500 ease-out"
          style={{ width: `${yes}%` }}
        />
        <div
          className="h-full bg-strike-pink dark:bg-rose-600 flex items-center justify-start pl-1 min-w-0 transition-[width] duration-500 ease-out"
          style={{ width: `${no}%` }}
        />
      </div>
      <div className="flex justify-between mt-1 text-sm text-stone-600 dark:text-stone-400">
        <span>👍 Haan {yes}%</span>
        <span className="font-medium">{totalVotes} vote{totalVotes !== 1 ? "s" : ""}</span>
        <span>👎 Nahi {no}%</span>
      </div>
    </div>
  );
}
