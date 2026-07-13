import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        forest: {
          950: "#04160F",
          900: "#07271B",
          800: "#0A3524",
          700: "#0D432E",
          600: "#14573C",
          500: "#1C6B4A",
        },
        lime: {
          brand: "#8FE649",
          soft: "#C9F27A",
        },
        cream: "#F6F7F5",
        ink: "#101613",
        mist: "#5C6660",
        line: "#E4E8E5",
      },
      fontFamily: {
        sans: ["Inter", "system-ui", "-apple-system", "Segoe UI", "sans-serif"],
      },
      boxShadow: {
        card: "0 8px 30px rgba(4, 22, 15, 0.08)",
        float: "0 20px 60px rgba(4, 22, 15, 0.25)",
      },
      backgroundImage: {
        "hero-grid":
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        "green-sheen":
          "radial-gradient(120% 120% at 85% 0%, #14573C 0%, #0A3524 45%, #07271B 100%)",
      },
    },
  },
  plugins: [],
};
export default config;
