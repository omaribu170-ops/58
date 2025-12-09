/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'brand-red': '#E63E32',
        'brand-orange': '#F18A21',
        'brand-yellow': '#F8C033',
      },
      fontFamily: {
        sans: ['IBM Plex Arabic', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
