import type { Config } from "tailwindcss";

// Theme-aware palette. Every colour used by the site's pages resolves to a CSS
// variable (styles/globals.css), so one class such as `text-slate-300` reads
// correctly in both the light theme (default) and the dark theme.
const PALETTES = [
  "slate", "indigo", "violet", "purple", "emerald", "green", "sky", "blue",
  "cyan", "teal", "amber", "yellow", "orange", "rose", "red", "pink",
] as const;
const SHADES = ["50", "100", "200", "300", "400", "500", "600", "700", "800", "900", "950"];

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;
const themed: Record<string, Record<string, string>> = {};
for (const p of PALETTES) {
  themed[p] = Object.fromEntries(SHADES.map((s) => [s, v(`${p}-${s}`)]));
}

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-display)", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
      colors: {
        ...themed,
        // `white` is the page's ink colour: white on the dark theme, near-black on the light one.
        white: v("ink-rgb"),
        gray: themed.slate,
        zinc: themed.slate,
        neutral: themed.slate,
        accent: {
          DEFAULT: v("accent-rgb"),
          ink: v("accent-ink-rgb"),
          warm: v("warm-rgb"),
        },
        card: v("card-rgb"),
        canvas: v("bg-rgb"),
      },
    },
  },
  plugins: [],
};

export default config;
