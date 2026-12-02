/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ["var(--font-grotesk)", '"Space Grotesk"', "sans-serif"],
        sans: ["var(--font-jakarta)", '"Plus Jakarta Sans"', "sans-serif"],
        mono: ["var(--font-mono)", '"Space Mono"', "monospace"],
      },
      borderWidth: {
        3: "3px",
      },
      boxShadow: {
        "brutal-sm": "2px 2px 0px 0px var(--border-color)",
        brutal: "4px 4px 0px 0px var(--border-color)",
        "brutal-md": "6px 6px 0px 0px var(--border-color)",
        "brutal-lg": "8px 8px 0px 0px var(--border-color)",
        "brutal-xl": "12px 12px 0px 0px var(--border-color)",
        "brutal-pop": "12px 12px 0px 0px var(--accent-pop)",
      },
      colors: {
        neo: {
          bg: "var(--bg-page)",
          text: "var(--text-main)",
          card: "var(--card-bg)",
          pop: "var(--accent-pop)",
          border: "var(--border-color)",
          yellow: "#fde047",
          pink: "#f472b6",
          rose: "#fb7185",
          crimson: "#dc2626",
          cyan: "#38bdf8",
          lime: "#86efac",
          purple: "#c084fc",
          green: "#15803d",
          black: "#121212",
        },
      },
    },
  },
  plugins: [],
};
