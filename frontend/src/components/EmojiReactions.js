/**
 * EMOJI REACTIONS COMPONENT
 * ==========================
 * Fun emoji buttons that "react" to the post. For this prototype we only
 * display them and optionally show a pop animation on click (state is not
 * persisted to backend - you could add a reactions API later).
 * Emojis: support, love, think, fire, celebrate
 */
import React, { useState } from "react";

const EMOJIS = [
  { id: "support", emoji: "👍", label: "Support" },
  { id: "love", emoji: "❤️", label: "Love" },
  { id: "think", emoji: "🤔", label: "Think" },
  { id: "fire", emoji: "🔥", label: "Fire" },
  { id: "celebrate", emoji: "🎉", label: "Celebrate" },
];

export default function EmojiReactions({ onReact }) {
  const [popped, setPopped] = useState(null);

  const handleClick = (id) => {
    setPopped(id);
    onReact?.(id);
    setTimeout(() => setPopped(null), 300);
  };

  return (
    <div className="flex flex-wrap gap-2 items-center">
      <span className="text-sm text-stone-500 dark:text-stone-400 mr-1">Reactions:</span>
      {EMOJIS.map(({ id, emoji, label }) => (
        <button
          key={id}
          type="button"
          onClick={() => handleClick(id)}
          className={`p-1.5 rounded-lg bg-stone-200 dark:bg-stone-700 hover:bg-strike-yellow dark:hover:bg-amber-700 transition ${popped === id ? "animate-pop" : ""}`}
          title={label}
          aria-label={label}
        >
          <span className="text-lg">{emoji}</span>
        </button>
      ))}
    </div>
  );
}
