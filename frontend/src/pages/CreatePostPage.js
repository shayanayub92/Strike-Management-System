/**
 * CREATE POST PAGE
 * =================
 * Form to submit a new anonymous post: title, description, category.
 * All labels and placeholders use Desi wording. On success we redirect to the new post's detail page.
 */
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createPost } from "../api/client";
import { CATEGORY_OPTIONS } from "../utils/desiLabels";

export default function CreatePostPage() {
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0].value);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      const post = await createPost({ title: title.trim(), description: description.trim(), category });
      navigate(`/post/${post.id}`);
    } catch (err) {
      setError(err.body?.detail || err.message || "Failed to create post");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      {/* Desi page title - "Apna Masla Bataye" style */}
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-6">
        Apna Masla Bataye ✏️
      </h1>
      <p className="text-stone-600 dark:text-stone-400 mb-6">
        Share an issue or proposal anonymously. No login required.
      </p>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Masla Ka Naam / Topic
          </label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Masla Ka Naam / Topic"
            maxLength={200}
            required
            className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:ring-2 focus:ring-strike-blue focus:border-transparent"
          />
        </div>

        <div>
          <label htmlFor="description" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Detail Mein Bataye
          </label>
          <textarea
            id="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Detail Mein Bataye"
            rows={6}
            required
            className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:ring-2 focus:ring-strike-blue focus:border-transparent resize-y"
          />
        </div>

        <div>
          <label htmlFor="category" className="block text-sm font-medium text-stone-700 dark:text-stone-300 mb-1">
            Kis Type Ka Masla?
          </label>
          <select
            id="category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-stone-300 dark:border-stone-600 bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100"
          >
            {CATEGORY_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>{opt.label}</option>
            ))}
          </select>
        </div>

        {error && (
          <p className="text-red-500 text-sm">{error}</p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 rounded-xl bg-strike-orange dark:bg-amber-600 text-white font-bold hover:opacity-90 disabled:opacity-50 transition"
        >
          {loading ? "Bhej rahe hain…" : "Bhej Do / Submit Karo"}
        </button>
      </form>
    </div>
  );
}
