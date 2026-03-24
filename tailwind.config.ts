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
          DEFAULT: "#0A0E1A",
          light: "#1A1F2E",
          secondary: "#111827",
        },
        // accent — warm peach (Hana's signature)
        peach: {
          DEFAULT: "#E8A87C",
          light: "#F4C6A0",
          dark: "#D4956A",
        },
        // 'rose' kept as alias for peach (used in WaitlistForm)
        rose: {
          DEFAULT: "#E8A87C",
          light: "#F4C6A0",
          dark: "#D4956A",
        },
        cream: {
          DEFAULT: "#F5F0EB",
          muted: "#9CA3AF",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-dm-serif)", "'DM Serif Display'", "Georgia", "serif"],
      },
      animation: {
        "fade-up": "fadeUp 0.8s ease-out forwards",
        "glow-pulse": "glowPulse 8s ease-in-out infinite",
        float: "float 10s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.6", transform: "scale(1)" },
          "50%": { opacity: "1", transform: "scale(1.05)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
      },
    },
  },
  plugins: [],
};
export default config;
