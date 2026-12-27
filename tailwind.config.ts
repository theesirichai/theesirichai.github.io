import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-thai)", "var(--font-display)", "sans-serif"],
        display: ["var(--font-display)", "var(--font-thai)", "sans-serif"],
        mono: ["var(--font-mono)", "var(--font-thai)", "monospace"],
      },
      colors: {
        ink: "var(--ink)",
        win: "var(--win)",
        desk: "var(--desk)",
        "desk-dot": "var(--desk-dot)",
        bevel: "var(--bevel)",
        muted: "var(--muted)",
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};

export default config;
