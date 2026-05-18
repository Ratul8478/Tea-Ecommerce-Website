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
        "tea-green": "#374151", // Gray (Text & Dark elements)
        "tea-gold": "#F97316",  // Orange (Primary accents)
        "tea-cream": "#FFFFFF", // White (Backgrounds)
        "prof-yellow": "#EAB308", // Yellow (Highlights)
      },
      fontFamily: {
        serif: ["var(--font-serif)"],
        sans: ["var(--font-sans)"],
      },
    },
  },
  plugins: [],
};
export default config;
