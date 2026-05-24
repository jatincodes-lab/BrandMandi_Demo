import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#111111",
        charcoal: "#1d1d1d",
        sand: "#f4efe8",
        ember: "#f97316",
        muted: "#6b6b6b"
      },
      fontFamily: {
        sans: ["var(--font-sans)"],
        serif: ["var(--font-serif)"]
      },
      boxShadow: {
        soft: "0 24px 70px rgba(17, 17, 17, 0.12)"
      },
      backgroundImage: {
        "hero-grid":
          "radial-gradient(circle at top right, rgba(249,115,22,0.24), transparent 28%), linear-gradient(135deg, rgba(255,255,255,0.92), rgba(244,239,232,0.8))"
      }
    }
  },
  plugins: []
};

export default config;
