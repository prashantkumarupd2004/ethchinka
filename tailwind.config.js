/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
    "./data/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: "#ffffff",
        sand: "#f3efe9",
        clay: "#c98a6b",
        terracotta: "#b5674a",
        ink: "#2b2320",
        mocha: "#6f5c4d",
        blush: "#e7cfc4",
        gold: "#c9a86a",
        champagne: "#e6d3ac",
        noir: "#1a1512",
        wine: "#7a1015",
        maroon: "#8a1a24",
        peach: "#f6ddc4",
        ivory: "#f7f2e8",
        charcoal: "#1c1a17",
        bronze: "#b5894f",
      },
      fontFamily: {
        serif: ["var(--font-playfair)", "Georgia", "serif"],
        sans: ["var(--font-jost)", "system-ui", "sans-serif"],
      },
      maxWidth: {
        wrap: "1280px",
      },
    },
  },
  plugins: [],
};
