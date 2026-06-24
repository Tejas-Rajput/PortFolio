import type { Config } from "tailwindcss";

/**
 * Color tokens are defined in app/globals.css as CSS variables.
 * Tailwind exposes them under semantic names. Change a value in globals.css
 * and it flows here — single source of truth.
 */
const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: ["selector", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        // Brand
        primary: {
          DEFAULT: "var(--primary)",
          glow: "var(--primary-glow)",
          soft: "var(--primary-soft)",
          ring: "var(--primary-ring)",
        },
        accent2: "var(--accent-2)",
        accent3: "var(--accent-3)",

        // Surfaces
        bg: {
          DEFAULT: "var(--bg)",
          soft: "var(--bg-soft)",
          card: "var(--bg-card)",
          elev: "var(--bg-elev)",
        },

        // Text
        foreground: "var(--foreground)",
        muted: "var(--muted)",
        "mute-dim": "var(--mute-dim)",

        // Lines
        border: "var(--border)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains)", "ui-monospace", "monospace"],
      },
      animation: {
        "gradient-x": "gradient-x 8s ease infinite",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
      },
      keyframes: {
        "gradient-x": {
          "0%, 100%": { "background-position": "0% 50%" },
          "50%": { "background-position": "100% 50%" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%, 100%": { opacity: "0.4" },
          "50%": { opacity: "1" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
