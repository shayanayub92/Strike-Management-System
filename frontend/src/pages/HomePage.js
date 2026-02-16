/**
 * HOME PAGE
 * ==========
 * Main feed: list of posts with sort tabs (Desi labels) and category filter.
 * Sort options: Recent, Most Supported, "Abhi Chal Rahi Hai 🔥" (Trending),
 * "Sabse Garma Garam ⚡" (Controversial). Pass sortBy to PostCard for pulse/bounce animation.
 */
import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getPosts } from "../api/client";
import PostCard from "../components/PostCard";
import { CATEGORY_OPTIONS } from "../utils/desiLabels";

const SORT_OPTIONS = [
  { value: "recent", label: "🕐 Recent" },
  { value: "most_supported", label: "👍 Most Supported" },
  { value: "trending", label: "Abhi Chal Rahi Hai 🔥" },
  { value: "controversial", label: "Sabse Garma Garam ⚡" },
];

export default function HomePage() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [sortBy, setSortBy] = useState("recent");
  const [category, setCategory] = useState("");

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    getPosts({
      sortBy,
      category: category || null,
    })
      .then((data) => {
        if (!cancelled) setPosts(data);
      })
      .catch((err) => {
        if (!cancelled) setError(err.body?.detail || err.message || "Failed to load posts");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, [sortBy, category]);

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-4">
        Anonymous feed
      </h1>

      {/* Sort and filter - Desi labels for Trending and Controversial */}
      <div className="flex flex-wrap gap-2 mb-6">
        {SORT_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => setSortBy(opt.value)}
            className={`px-4 py-2 rounded-xl font-medium transition ${
              sortBy === opt.value
                ? "bg-strike-orange dark:bg-amber-600 text-white"
                : "bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300 hover:bg-stone-300 dark:hover:bg-stone-600"
            }`}
          >
            {opt.label}
          </button>
        ))}
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="px-4 py-2 rounded-xl bg-stone-200 dark:bg-stone-700 text-stone-800 dark:text-stone-200 border-0"
          aria-label="Kis Type Ka Masla?"
        >
          <option value="">Sab Categories</option>
          {CATEGORY_OPTIONS.map((opt) => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>

      {error && (
        <div className="p-4 rounded-xl bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 mb-4">
          {error}
        </div>
      )}

      {loading ? (
        <p className="text-stone-500 dark:text-stone-400">Loading posts…</p>
      ) : posts.length === 0 ? (
        <p className="text-stone-500 dark:text-stone-400 py-8">
          No posts yet. <Link to="/create" className="text-strike-blue dark:text-blue-400 underline">Pehla post aap banao!</Link>
        </p>
      ) : (
        <ul className="space-y-6">
          {posts.map((post) => (
            <li key={post.id}>
              {/* Pass sortBy so PostCard can add pulse (trending) or bounce (controversial) */}
              <PostCard {...post} sortBy={sortBy} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
