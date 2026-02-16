/**
 * FUN BANNERS & SLOGANS
 * ======================
 * - VOTE_BANNERS: shown after user votes (encouraging messages).
 * - SLOGANS: fun slogans for rotating banner and vote popup.
 *   Used in SloganBanner (rotating) and as random popup when user votes.
 */

export const VOTE_BANNERS = [
  "Your voice matters! 🗳️",
  "Vote cast! Democracy in action. ✨",
  "Thanks for voting! 🎉",
  "One vote, big impact! 💪",
  "You're making a difference! 🌟",
  "Vote recorded! High five! 🙌",
  "Every vote counts! 📊",
  "You're part of the conversation! 💬",
  "Nice one! 🎯",
  "Strike management level: expert! 🏆",
  "Vote logged! Keep it up! 🚀",
  "Your opinion is in! 📝",
];

/** Fun slogans for banner and vote popup (Desi / resistance themed) */
export const SLOGANS = [
  "Tulba Nahi Mante Zulm K Zapte",
  "Long Live Resistance",
  "Zinda Hain Tulba, Zinda Hain",
  "Thaa Thaa 🔥",
];

/**
 * Pick a random banner from the list (used after voting)
 */
export function getRandomBanner() {
  return VOTE_BANNERS[Math.floor(Math.random() * VOTE_BANNERS.length)];
}

/**
 * Pick a random slogan (for vote popup or rotating banner)
 */
export function getRandomSlogan() {
  return SLOGANS[Math.floor(Math.random() * SLOGANS.length)];
}
