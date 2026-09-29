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
          // Deep forest green — main brand, header/footer, primary buttons
          green: "#16301F",
          greenDeep: "#0F2419",
          greenSoft: "#22492F",
          // Warm ivory background
          cream: "#FBF8F1",
          creamDark: "#F1EAD9",
          // Muted antique gold
          gold: "#B08D3C",
          goldDark: "#8A6A1F",
          goldLight: "#C9A84A",
          goldText: "#8A6A1F", // alias for darker gold text
          // Burgundy — accent only (<5% of any screen)
          red: "#7A1F26",
          redDark: "#5C171C",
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
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "Georgia", "serif"],
        fa: ["var(--font-fa)", "Vazirmatn", "system-ui", "sans-serif"],
        faDisplay: ["var(--font-fa-display)", "Vazirmatn", "serif"],
      },
      borderRadius: {
        xl: "0.875rem",
        "2xl": "1.25rem",
      },
      boxShadow: {
        card: "0 1px 2px rgba(15,36,25,0.05), 0 8px 24px -12px rgba(15,36,25,0.14)",
        soft: "0 2px 12px -4px rgba(15,36,25,0.08)",
      },
      spacing: {
        // 8px scale already default; keep explicit tokens if needed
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
