import type { Config } from "tailwindcss";

/**
 * Palette A — “Saffron Estate” (AliBazar design system)
 * 60% cream surfaces · 30% forest green chrome · 10% gold + CTA red
 * Gold = accents only (never large fills). One CTA red for buy actions.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          /* CTA — single buy color */
          red: "#A33B2C",
          redDark: "#8B2E22",
          /* Forest family */
          green: "#1A3D2E",
          greenDeep: "#0F2419",
          greenSoft: "#2F5C45",
          /* Warm neutrals */
          cream: "#F7F1E6",
          creamDark: "#EDE4D4",
          /* Gold — accents only */
          gold: "#C4A35A",
          goldText: "#E8D5A3",
          goldLight: "#D4BC7A",
          goldDark: "#A68B3D",
        },
        ink: {
          900: "#1C1917",
          700: "#3F3A36",
          500: "#6B6560",
          300: "#B0A99F",
          100: "#EDE8E0",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
        display: ["Cormorant Garamond", "Georgia", "serif"],
        fa: ["Vazirmatn", "system-ui", "sans-serif"],
        nastaliq: ["Gulzar", "Vazirmatn", "serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,36,25,0.05), 0 8px 24px -12px rgba(15,36,25,0.14)",
        soft: "0 2px 12px -4px rgba(15,36,25,0.08)",
        cardHover: "0 4px 20px -8px rgba(15,36,25,0.18)",
      },
      transitionDuration: {
        150: "150ms",
        200: "200ms",
        250: "250ms",
      },
      keyframes: {
        slideIn: {
          from: { transform: "translateX(100%)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        slideInRtl: {
          from: { transform: "translateX(-100%)", opacity: "0" },
          to: { transform: "translateX(0)", opacity: "1" },
        },
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        slideIn: "slideIn 0.25s ease-out",
        slideInRtl: "slideInRtl 0.25s ease-out",
        fadeIn: "fadeIn 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
