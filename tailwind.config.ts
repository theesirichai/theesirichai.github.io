import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        raw: {
          bg: "rgb(var(--raw-bg-rgb) / <alpha-value>)",
          panel: "rgb(var(--raw-panel-rgb) / <alpha-value>)",
          surface: "rgb(var(--raw-surface-rgb) / <alpha-value>)",
          border: "rgb(var(--raw-border-rgb) / <alpha-value>)",
          muted: "rgb(var(--raw-muted-rgb) / <alpha-value>)",
          paper: "rgb(var(--raw-paper-rgb) / <alpha-value>)",
          accent: "rgb(var(--raw-accent-rgb) / <alpha-value>)",
        },
      },
      fontFamily: {
        mono: [
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "Liberation Mono",
          "Courier New",
          "monospace",
        ],
      },
    },
  },
  plugins: [],
};

export default config;
