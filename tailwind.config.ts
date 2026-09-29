/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#040409",
          card: "#0d0e15",
          navy: "#0b0c2b",
          blue: "#2e5ef0",
          lime: "#bae64b",
        },
      },
    },
  },
  plugins: [],
};
