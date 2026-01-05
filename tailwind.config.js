/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'law-navy': '#0f172a',
        'law-gold': '#b45309',
      },
    },
  },
  plugins: [],
}