import { type Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx,js,jsx}", "./components/**/*.{ts,tsx,js,jsx}", "./lib/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        cyber: {
          bg: "#0a0a0a",
          accent: "#00ff87",
          glass: "rgba(20,20,20,0.85)",
        },
      },
      keyframes: {
        "pan-grid": {
          from: { backgroundPosition: "0 0" },
          to: { backgroundPosition: "40px 40px" },
        },
      },
      animation: {
        "pan-grid": "pan-grid 12s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
