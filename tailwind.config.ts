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
        cream: "#FAF7F2",
        blush: "#F6E8EE",
        rose: {
          DEFAULT: "#B76E79",
          deep: "#8C4554",
          soft: "#E8C4CC",
        },
        sage: {
          DEFAULT: "#6B8F71",
          deep: "#4A6B52",
          mist: "#E6EFE7",
        },
        gold: {
          DEFAULT: "#C4A574",
          deep: "#9A7B4F",
        },
        ink: "#2C2420",
        muted: "#7A7068",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "Georgia", "serif"],
        sans: ["var(--font-outfit)", "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 18px 50px -20px rgba(140, 69, 84, 0.28)",
        card: "0 10px 30px -12px rgba(44, 36, 32, 0.12)",
      },
      backgroundImage: {
        "petal-wash":
          "radial-gradient(1200px 500px at 10% -10%, rgba(232, 196, 204, 0.45), transparent), radial-gradient(900px 400px at 100% 0%, rgba(230, 239, 231, 0.6), transparent)",
      },
    },
  },
  plugins: [],
};
export default config;
