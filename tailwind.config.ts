import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: "#1D4ED8", // Primary blue
          dark: "#1E3A8A",    // Dark blue
          bg: "#FFFFFF",      // Pure white page background
          surface: "#F8FAFC", // Alternate light gray-blue section
          accent: "#38BDF8",  // Accent sky
          success: "#16A34A", // Success green
          warning: "#F59E0B", // Warning amber
          text: "#0F172A",    // Near-black main text
          muted: "#64748B",   // Muted slate
          border: "#E2E8F0",  // 1px border
          card: "#FFFFFF",    // White cards
        },
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Noto Sans Sinhala",
          "Noto Sans Tamil",
          "sans-serif",
        ],
      },
      boxShadow: {
        soft: "0 2px 10px -2px rgba(15, 23, 42, 0.06), 0 4px 16px -2px rgba(15, 23, 42, 0.04)",
        card: "0 4px 20px -2px rgba(29, 78, 216, 0.06), 0 2px 8px -2px rgba(15, 23, 42, 0.04)",
        hover: "0 10px 25px -4px rgba(29, 78, 216, 0.12), 0 6px 12px -2px rgba(15, 23, 42, 0.06)",
        modal: "0 20px 40px -10px rgba(15, 23, 42, 0.25)",
      },
      borderRadius: {
        DEFAULT: "0.75rem", // 12px
        "xl": "0.875rem",   // 14px
        "2xl": "1rem",      // 16px
        "3xl": "1.5rem",    // 24px
      },
      minHeight: {
        touch: "44px",
      },
      minWidth: {
        touch: "44px",
      },
      screens: {
        'xs': '390px',
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(16px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        scaleIn: {
          "0%": { opacity: "0", transform: "scale(0.96)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        pop: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.12)" },
          "100%": { transform: "scale(1)" },
        },
        shake: {
          "0%, 100%": { transform: "translateX(0)" },
          "25%, 75%": { transform: "translateX(-4px)" },
          "50%": { transform: "translateX(4px)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 300ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        "scale-in": "scaleIn 200ms cubic-bezier(0.22, 1, 0.36, 1) forwards",
        pop: "pop 220ms cubic-bezier(0.22, 1, 0.36, 1)",
        shake: "shake 250ms cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
