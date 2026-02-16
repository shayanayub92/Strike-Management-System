/**
 * POST CARD COMPONENT
 * ===================
 * Preview of a single post: title, category (Desi label), snippet, vote bar (Haan/Nahi),
 * comment count, emoji reactions. When sortBy is "trending" we add animate-pulse;
 * when "controversial" we add animate-bounce for a fun effect.
 */
import React from "react";
import { Link } from "react-router-dom";
import VoteBar from "./VoteBar";
import EmojiReactions from "./EmojiReactions";
import { formatRelativeDate } from "../utils/formatDate";
import { getCategoryLabel } from "../utils/desiLabels";

export default function PostCard({
  id,
  title,
  description,
  category,
  created_at,
  yes_count = 0,
  no_count = 0,
  comment_count = 0,
  sortBy,
}) {
  const total = yes_count + no_count;
  const yesPct = total ? (yes_count / total) * 100 : 0;
  const noPct = total ? (no_count / total) * 100 : 0;
  const snippet = description.length > 120 ? description.slice(0, 120) + "…" : description;

  // Fun animations: trending = pulse, controversial = bounce (Tailwind classes)
  const animationClass =
    sortBy === "trending"
      ? "animate-pulse"
      : sortBy === "controversial"
        ? "animate-bounce"
        : "";

  return (
    <article
      className={`bg-white dark:bg-stone-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow overflow-hidden border border-stone-200 dark:border-stone-700 ${animationClass}`}
    >
      <Link to={`/post/${id}`} className="block p-5">
        <span className="inline-block px-3 py-0.5 rounded-full text-xs font-medium bg-strike-blue/20 dark:bg-strike-blue/30 text-strike-blue dark:text-blue-300 mb-2">
          {getCategoryLabel(category)}
        </span>
        <h2 className="text-xl font-bold text-stone-900 dark:text-white mb-1 hover:text-strike-orange dark:hover:text-amber-400 transition">
          {title}
        </h2>
        <p className="text-sm text-stone-600 dark:text-stone-400 mb-3">{snippet}</p>
        <p className="text-xs text-stone-400 dark:text-stone-500">{formatRelativeDate(created_at)}</p>
      </Link>

      <div className="px-5 pb-4">
        <VoteBar
          yesPercentage={yesPct}
          noPercentage={noPct}
          totalVotes={total}
        />
        <div className="flex items-center justify-between mt-3">
          <span className="text-sm text-stone-500 dark:text-stone-400">
            💬 {comment_count} comment{comment_count !== 1 ? "s" : ""}
          </span>
          <EmojiReactions />
        </div>
      </div>
    </article>
  );
}
