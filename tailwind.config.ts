import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        navy: {
          50:  "#EEF2F9",
          100: "#D4DFF0",
          200: "#A9BFDF",
          300: "#7E9FCF",
          400: "#537FBE",
          500: "#0F2B5B",
          600: "#0C2350",
          700: "#091A3D",
          800: "#06112A",
          900: "#030917",
        },
        gold: {
          50:  "#FDF8EE",
          100: "#FAF0D5",
          200: "#F4E0AA",
          300: "#EDCF80",
          400: "#E6BE55",
          500: "#C8973A",
          600: "#A37A2E",
          700: "#7D5D22",
          800: "#563F17",
          900: "#30220C",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "monospace"],
      },
      animation: {
        "fade-in-up": "fadeInUp 0.6s ease forwards",
        "fade-in":    "fadeIn 0.5s ease forwards",
        "slide-left": "slideLeft 0.6s ease forwards",
        "float":      "float 4s ease-in-out infinite",
        "pulse-gold": "pulseGold 2s ease-in-out infinite",
      },
      keyframes: {
        fadeInUp: {
          "0%":   { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        fadeIn: {
          "0%":   { opacity: "0" },
          "100%": { opacity: "1" },
        },
        slideLeft: {
          "0%":   { opacity: "0", transform: "translateX(24px)" },
          "100%": { opacity: "1", transform: "translateX(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%":      { transform: "translateY(-10px)" },
        },
        pulseGold: {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(200,151,58,0.4)" },
          "50%":      { boxShadow: "0 0 0 12px rgba(200,151,58,0)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
