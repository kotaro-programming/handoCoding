import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "var(--font-noto-sans-jp)",
          "Helvetica",
          "Arial",
          "Hiragino Kaku Gothic ProN",
          "Yu Gothic",
          "sans-serif",
        ],
      },
      colors: {
        ink: "#0b0b0d",
        moss: "#52685d",
        sage: "#dce7df",
        clay: "#c76b4c",
        gold: "#c69b43",
        mist: "#f5f7f4",
      },
      boxShadow: {
        soft: "0 18px 45px rgba(11, 11, 13, 0.11)",
      },
    },
  },
  plugins: [],
};

export default config;
