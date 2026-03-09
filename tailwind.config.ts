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
        brand: {
          50:  "#f0f4ff",
          100: "#e0e9ff",
          400: "#6b8aff",
          500: "#4f6ef7",
          600: "#3b56e8",
          700: "#2d43cc",
          900: "#1a2680",
        },
        dark: {
          900: "#060b18",
          800: "#0d1526",
          700: "#141f38",
          600: "#1e2d4d",
          500: "#2a3d63",
        },
      },
      fontFamily: {
        sans: ["var(--font-pretendard)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(79,110,247,0.25) 0%, transparent 70%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(30,45,77,0.8) 0%, rgba(20,31,56,0.9) 100%)",
        "cta-gradient":
          "linear-gradient(135deg, #4f6ef7 0%, #6b8aff 50%, #3b56e8 100%)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        "pulse-slow": "pulse 3s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;