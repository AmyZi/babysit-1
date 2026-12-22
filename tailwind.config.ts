import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FAF6EF",
        sand: "#F1EADD",
        ink: "#1E2A25",
        sage: { DEFAULT: "#2F5D50", soft: "#DCE8E2" },
        clay: "#C9704B",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      keyframes: {
        fadeUp: { "0%": { opacity: "0", transform: "translateY(8px)" }, "100%": { opacity: "1", transform: "none" } },
        slideIn: { "0%": { transform: "translateX(100%)" }, "100%": { transform: "none" } },
      },
      animation: { fadeUp: "fadeUp .35s ease-out", slideIn: "slideIn .3s ease-out" },
    },
  },
  plugins: [],
};
export default config;
