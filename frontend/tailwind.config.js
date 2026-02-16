/** @type {import('tailwindcss').Config} */
// Tailwind config: we add custom colors and animations for our fun, playful UI
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  darkMode: "class", // Enables dark mode when <html> has class="dark"
  theme: {
    extend: {
      // Custom colors - bright and playful
      colors: {
        "strike-yellow": "#FFE135",
        "strike-orange": "#FF8C42",
        "strike-pink": "#FF6B9D",
        "strike-green": "#7CB342",
        "strike-blue": "#42A5F5",
        "strike-purple": "#AB47BC",
      },
      // Keyframe animations for vote bars and fun effects
      keyframes: {
        "bar-fill": {
          "0%": { width: "0%" },
          "100%": { width: "var(--fill-width, 50%)" },
        },
        "pop": {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.15)" },
          "100%": { transform: "scale(1)" },
        },
        "wiggle": {
          "0%, 100%": { transform: "rotate(-2deg)" },
          "50%": { transform: "rotate(2deg)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        "bar-fill": "bar-fill 0.6s ease-out forwards",
        "pop": "pop 0.3s ease-out",
        "wiggle": "wiggle 0.4s ease-in-out",
        "fade-in": "fade-in 0.3s ease-out",
      },
    },
  },
  plugins: [],
};
