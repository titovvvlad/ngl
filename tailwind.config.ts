import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        accent: "#67E452",
        "accent-10": "rgba(103,228,82,0.1)",
        "accent-20": "rgba(103,228,82,0.2)",
        dark: "#212629",
        card: "#F5F7F9",
        secondary: "#6B7280",
        error: "#EF4444",
      },
      borderRadius: {
        card: "15px",
        btn: "10px",
        input: "8px",
      },
      fontFamily: {
        sans: ["Montserrat", "sans-serif"],
      },
    },
  },
  plugins: [],
};
export default config;
