import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#0a0a0a",
          secondary: "#121212",
        },
        purple: {
          DEFAULT: "#7c3aed",
          light: "#a855f7",
          dark: "#6d28d9",
          glow: "rgba(124, 58, 237, 0.4)",
        },
      },
      backdropBlur: {
        glass: "16px",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
