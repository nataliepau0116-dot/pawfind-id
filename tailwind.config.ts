import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#172026",
        coral: "#f26b5b",
        teal: "#0f9d8b",
        leaf: "#2f8f5b",
        sun: "#f4bd46",
        mist: "#f4f7f6"
      },
      boxShadow: {
        soft: "0 20px 60px rgba(23, 32, 38, 0.10)"
      }
    }
  },
  plugins: []
};

export default config;
