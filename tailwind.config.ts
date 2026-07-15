import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#050505",
        surface: "#0D0D0D",
        card: "#141414",
        line: "#2A2A2A",
        primary: "#FFFFFF",
        secondary: "#B0B0B0",
        muted: "#7C7C7C",
        electric: "#3B82F6",
        emerald: "#10B981",
        gold: "#F59E0B"
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(59,130,246,.24), 0 24px 80px rgba(20,82,180,.18)",
        "glow-strong": "0 0 0 1px rgba(59,130,246,.4), 0 30px 100px rgba(37,99,235,.26)"
      },
      backgroundImage: {
        "hero-radial": "radial-gradient(circle at 65% 20%, rgba(59,130,246,.18), transparent 34%), radial-gradient(circle at 20% 70%, rgba(16,185,129,.08), transparent 30%)"
      },
      animation: {
        marquee: "marquee 48s linear infinite",
        "marquee-reverse": "marquee-reverse 54s linear infinite",
        pulseSoft: "pulseSoft 4s ease-in-out infinite"
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" }
        },
        "marquee-reverse": {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" }
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.45", transform: "scale(1)" },
          "50%": { opacity: "0.85", transform: "scale(1.06)" }
        }
      }
    }
  },
  plugins: []
};

export default config;
