/**
 * COMMENT FORM COMPONENT
 * =======================
 * Anonymous comment form with Desi placeholder "Apni Rai Likhe 💬"
 * and submit button "Bhej Do / Submit Karo".
 */
import React, { useState } from "react";

export default function CommentForm({ postId, onCommentAdded }) {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;
    setError(null);
    setLoading(true);
    try {
      const { addComment } = await import("../api/client");
      await addComment(postId, content.trim());
      setContent("");
      onCommentAdded?.();
    } catch (err) {
      setError(err.body?.detail || err.message || "Failed to post comment");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2">
      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        placeholder="Apni Rai Likhe 💬"
        rows={3}
        className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:ring-2 focus:ring-strike-blue focus:border-transparent resize-none"
        maxLength={2000}
        disabled={loading}
      />
      {error && <p className="text-red-500 text-sm">{error}</p>}
      <button
        type="submit"
        disabled={loading || !content.trim()}
        className="px-4 py-2 rounded-lg bg-strike-blue dark:bg-blue-600 text-white font-medium hover:opacity-90 disabled:opacity-50 transition"
      >
        {loading ? "Bhej rahe hain…" : "Bhej Do / Submit Karo"}
      </button>
    </form>
  );
}
