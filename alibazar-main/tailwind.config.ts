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
        brand: {
          red: "#8B1A1A",
          redDark: "#6E1414",
          green: "#16301F",
          greenDeep: "#0F2419",
          greenSoft: "#22492F",
          cream: "#FAF6EF",
          creamDark: "#F1EAD9",
          gold: "#C9A227",
          goldText: "#D9B84A",
          goldLight: "#E2C766",
          goldDark: "#A8841A",
        },
        ink: {
          900: "#1A1A1A",
          700: "#3D3D3D",
          500: "#6B6B6B",
          300: "#B8B8B8",
          100: "#EDEDED",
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
