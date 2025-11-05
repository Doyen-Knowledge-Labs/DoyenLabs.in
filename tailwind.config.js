/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // We leave this empty on purpose!
      // We will define colors in index.css
    },
  },
  plugins: [],
}