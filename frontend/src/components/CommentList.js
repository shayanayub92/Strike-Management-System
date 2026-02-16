/**
 * COMMENT LIST COMPONENT
 * =======================
 * Renders a list of comments (anonymous - no usernames). Newest first.
 * Each comment shows content and relative time (e.g. "2 hours ago").
 */
import React from "react";
import { formatRelativeDate } from "../utils/formatDate";

export default function CommentList({ comments = [] }) {
  if (comments.length === 0) {
    return (
      <p className="text-stone-500 dark:text-stone-400 italic py-4">No comments yet. Be the first!</p>
    );
  }

  return (
    <ul className="space-y-3">
      {comments.map((comment) => (
        <li
          key={comment.id}
          className="p-4 rounded-xl bg-stone-100 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 animate-fade-in"
        >
          <p className="text-stone-800 dark:text-stone-200 whitespace-pre-wrap">{comment.content}</p>
          <p className="text-xs text-stone-400 dark:text-stone-500 mt-2">
            Anonymous • {formatRelativeDate(comment.created_at)}
          </p>
        </li>
      ))}
    </ul>
  );
}
