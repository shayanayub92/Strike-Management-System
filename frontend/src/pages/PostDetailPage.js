/**
 * POST DETAIL PAGE
 * =================
 * Full post with Desi labels: vote buttons "Haan, Bilkul 👍" / "Nahi, Nahi 👎",
 * "Vote Band Hone Wala Hai ⏳", comments "Apni Rai Likhe 💬". On vote we show
 * a random slogan popup. When post reaches ≥70% yes we trigger confetti animation.
 */
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost, vote } from "../api/client";
import VoteBar from "../components/VoteBar";
import CommentList from "../components/CommentList";
import CommentForm from "../components/CommentForm";
import EmojiReactions from "../components/EmojiReactions";
import Confetti from "../components/Confetti";
import { formatRelativeDate } from "../utils/formatDate";
import { getRandomSlogan } from "../utils/banners";
import { getCategoryLabel } from "../utils/desiLabels";

export default function PostDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [post, setPost] = useState(null);
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [voting, setVoting] = useState(false);
  const [banner, setBanner] = useState(null);
  const [showConfetti, setShowConfetti] = useState(false);

  const loadPost = () => {
    getPost(id)
      .then((data) => {
        setPost(data);
        const total = data.yes_count + data.no_count;
        const yesPct = total ? (data.yes_count / total) * 100 : 0;
        const noPct = total ? (data.no_count / total) * 100 : 0;
        setResults({
          yes_count: data.yes_count,
          no_count: data.no_count,
          total_votes: total,
          yes_percentage: yesPct,
          no_percentage: noPct,
        });
      })
      .catch((err) => setError(err.body?.detail || err.message || "Post not found"))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPost();
  }, [id]);

  const handleVote = async (voteType) => {
    setVoting(true);
    setBanner(null);
    try {
      const data = await vote(id, voteType);
      setResults(data);
      setBanner(getRandomSlogan());
      if (data.yes_percentage >= 70) setShowConfetti(true);
    } catch (err) {
      setError(err.body?.detail || err.message || "Vote failed");
    } finally {
      setVoting(false);
    }
  };

  if (loading) return <p className="text-stone-500">Loading…</p>;
  if (error && !post) {
    return (
      <div className="text-center py-12">
        <p className="text-red-500 mb-4">{error}</p>
        <button
          onClick={() => navigate("/")}
          className="px-4 py-2 rounded-lg bg-strike-blue text-white"
        >
          Back to feed
        </button>
      </div>
    );
  }

  const total = results ? results.total_votes : (post.yes_count + post.no_count);
  const yesPct = results ? results.yes_percentage : (total ? (post.yes_count / total) * 100 : 0);
  const noPct = results ? results.no_percentage : (total ? (post.no_count / total) * 100 : 0);

  return (
    <div className="max-w-3xl mx-auto">
      <button
        onClick={() => navigate("/")}
        className="text-strike-blue dark:text-blue-400 hover:underline mb-4"
      >
        ← Back to feed
      </button>

      <article className="bg-white dark:bg-stone-800 rounded-2xl shadow-lg border border-stone-200 dark:border-stone-700 overflow-hidden">
        <div className="p-6">
          <span className="inline-block px-3 py-0.5 rounded-full text-xs font-medium bg-strike-blue/20 dark:bg-strike-blue/30 text-strike-blue dark:text-blue-300 mb-2">
            {getCategoryLabel(post.category)}
          </span>
          <h1 className="text-2xl font-bold text-stone-900 dark:text-white mb-2">
            {post.title}
          </h1>
          <p className="text-sm text-stone-500 dark:text-stone-400 mb-4">
            {formatRelativeDate(post.created_at)}
          </p>
          <p className="text-stone-700 dark:text-stone-300 whitespace-pre-wrap mb-6">
            {post.description}
          </p>

          <div className="mb-6">
            <p className="text-xs text-stone-500 dark:text-stone-400 mb-2">
              Vote Band Hone Wala Hai ⏳
            </p>
            <p className="text-sm font-medium text-stone-600 dark:text-stone-400 mb-2">
              Vote (anonymous):
            </p>
            <div className="flex gap-3 mb-3">
              <button
                onClick={() => handleVote("yes")}
                disabled={voting}
                className="flex-1 py-3 rounded-xl bg-strike-green dark:bg-green-600 text-white font-bold hover:opacity-90 disabled:opacity-50 transition animate-fade-in"
              >
                Haan, Bilkul 👍
              </button>
              <button
                onClick={() => handleVote("no")}
                disabled={voting}
                className="flex-1 py-3 rounded-xl bg-strike-pink dark:bg-rose-600 text-white font-bold hover:opacity-90 disabled:opacity-50 transition animate-fade-in"
              >
                Nahi, Nahi 👎
              </button>
            </div>
            <VoteBar
              yesPercentage={yesPct}
              noPercentage={noPct}
              totalVotes={total}
            />
            {banner && (
              <p className="mt-3 py-2 px-4 rounded-xl bg-strike-yellow/50 dark:bg-amber-900/50 text-center font-medium animate-fade-in animate-pulse">
                {banner}
              </p>
            )}
          </div>

          <EmojiReactions />
        </div>
      </article>

      <section className="mt-8">
        <h2 className="text-xl font-bold text-stone-900 dark:text-white mb-4">
          Apni Rai Likhe 💬 ({post.comments?.length ?? 0})
        </h2>
        <CommentForm postId={id} onCommentAdded={loadPost} />
        <div className="mt-6">
          <CommentList comments={post.comments ?? []} />
        </div>
      </section>

      <Confetti show={showConfetti} onDone={() => setShowConfetti(false)} />
    </div>
  );
}
