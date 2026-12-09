import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",     // <--- Yahan se './src/' hata diya hai
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}", // (Aage components banayenge toh kaam aayega)
  ],
  theme: {
    extend: {
      colors: {
        pavogram: {
          royal: "#5B46F6",
          deep: "#3F2EE0",
          mint: "#00D2BB",
          navy: "#0D1017",
          light: "#F9FAFB",
        },
      },
    },
  },
  plugins: [],
};
export default config;