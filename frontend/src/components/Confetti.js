/**
 * CONFETTI COMPONENT
 * ===================
 * Simple CSS-only confetti burst when a post reaches ≥70% yes votes.
 * Renders many small colored divs that fall and fade using Tailwind
 * keyframes. No external library - beginner friendly.
 */
import React, { useEffect, useState } from "react";

const COLORS = ["#FFE135", "#FF8C42", "#7CB342", "#42A5F5", "#FF6B9D", "#AB47BC"];
const PIECES = 50;

export default function Confetti({ show = false, onDone }) {
  const [visible, setVisible] = useState(show);

  useEffect(() => {
    if (!show) {
      setVisible(false);
      return;
    }
    setVisible(true);
    // After animation (e.g. 3s), hide and notify parent
    const t = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 3000);
    return () => clearTimeout(t);
  }, [show, onDone]);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[100] overflow-hidden"
      aria-hidden="true"
    >
      {Array.from({ length: PIECES }).map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 rounded-sm confetti-piece"
          style={{
            left: `${Math.random() * 100}%`,
            top: "-10px",
            backgroundColor: COLORS[i % COLORS.length],
            animation: `confetti-fall ${1.5 + Math.random() * 1.5}s ease-out forwards`,
            animationDelay: `${Math.random() * 0.3}s`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}
      {/* Keyframes are in index.css for confetti-fall */}
    </div>
  );
}
