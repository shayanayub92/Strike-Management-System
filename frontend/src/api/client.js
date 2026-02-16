/**
 * API CLIENT
 * ===========
 * Base URL for our FastAPI backend. In development, React runs on port 3000
 * and FastAPI on 8000, so we need to proxy or use full URL.
 * Create React App can proxy via "proxy" in package.json - we use that.
 */
const API_BASE = process.env.REACT_APP_API_URL || "";

/**
 * Helper: fetch with JSON and throw on error status
 */
async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });
  if (!res.ok) {
    const err = new Error(res.statusText);
    err.status = res.status;
    try {
      err.body = await res.json();
    } catch {
      err.body = await res.text();
    }
    throw err;
  }
  return res.json();
}

/**
 * GET /posts - list posts with optional sort and category
 */
export async function getPosts({ sortBy = "recent", category = null } = {}) {
  const params = new URLSearchParams({ sort_by: sortBy });
  if (category) params.set("category", category);
  return request(`/posts?${params}`);
}

/**
 * POST /posts - create a new post
 */
export async function createPost({ title, description, category }) {
  return request("/posts", {
    method: "POST",
    body: JSON.stringify({ title, description, category }),
  });
}

/**
 * GET /posts/:id - get post detail with comments and vote counts
 */
export async function getPost(id) {
  return request(`/posts/${id}`);
}

/**
 * POST /posts/:id/vote - vote yes or no
 */
export async function vote(postId, voteType) {
  return request(`/posts/${postId}/vote`, {
    method: "POST",
    body: JSON.stringify({ vote_type: voteType }),
  });
}

/**
 * GET /posts/:id/results - get vote percentages (for live updates)
 */
export async function getVoteResults(postId) {
  return request(`/posts/${postId}/results`);
}

/**
 * POST /posts/:id/comment - add a comment
 */
export async function addComment(postId, content) {
  return request(`/posts/${postId}/comment`, {
    method: "POST",
    body: JSON.stringify({ content }),
  });
}
