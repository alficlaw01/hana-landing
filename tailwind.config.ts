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
        navy: {
          DEFAULT: "#0B1426",
          light: "#111D38",
          dark: "#060E1A",
        },
        rose: {
          DEFAULT: "#D48B8B",
          light: "#E8AAAA",
          dark: "#B87070",
        },
        gold: {
          DEFAULT: "#C9A84C",
          light: "#DFC06A",
          shimmer: "#E8D48A",
        },
        teal: {
          DEFAULT: "#4FA8C9",
          light: "#7BC0DB",
          dark: "#2E8FB0",
        },
        cream: {
          DEFAULT: "#F0EBE5",
          light: "#F7F3EF",
          muted: "#C8C2BA",
        },
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      animation: {
        "float-slow": "float 8s ease-in-out infinite",
        "float-medium": "float 6s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "pulse-soft": "pulseSoft 3s ease-in-out infinite",
        shimmer: "shimmer 2.5s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-18px)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        shimmer: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
      },
      backgroundImage: {
        "gradient-navy": "linear-gradient(180deg, #0B1426 0%, #060E1A 100%)",
        "gradient-gold": "linear-gradient(135deg, #C9A84C 0%, #E8D48A 50%, #C9A84C 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
