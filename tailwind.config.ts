import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { 950: "#070a12", 900: "#0b0f1a", 800: "#111726", 700: "#182036", 600: "#222c47", 500: "#34416a" },
        volt: { DEFAULT: "#ffcb05", dark: "#e6b400" },
        poke: { DEFAULT: "#ee1515", dark: "#c40f0f" },
        sapphire: { DEFAULT: "#2f6bff", light: "#22d3ee" },
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(255,203,5,.25), 0 10px 40px -10px rgba(255,203,5,.25)",
      },
      keyframes: {
        slideIn: { from: { transform: "translateX(100%)" }, to: { transform: "translateX(0)" } },
        fadeIn: { from: { opacity: "0" }, to: { opacity: "1" } },
        pop: { "0%": { transform: "scale(1)" }, "50%": { transform: "scale(1.3)" }, "100%": { transform: "scale(1)" } },
      },
      animation: { slideIn: "slideIn .28s ease-out", fadeIn: "fadeIn .2s ease-out", pop: "pop .25s ease-out" },
    },
  },
  plugins: [],
};
export default config;
