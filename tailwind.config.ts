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
        pavogram: {
          royal: "#5B46F6",    // Primary Indigo
          deep: "#3F2EE0",     // Deep Violet
          mint: "#00D2BB",     // Accent Cyan
          navy: "#0D1017",     // Dark Mode Base
          light: "#F9FAFB",    // Background White/Grey
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'], // Clean UI ke liye
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
};
export default config;