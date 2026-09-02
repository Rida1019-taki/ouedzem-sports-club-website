/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#0A192F', // Deep Navy
          light: '#172A45',
          dark: '#020C1B',
        },
        accent: {
          DEFAULT: '#00B4D8', // Swimming pool blue / Cyan
          light: '#90E0EF',
          dark: '#0077B6',
        },
        premium: {
          gold: '#C5A059',
          beige: '#F5F5DC',
        }
      },
      fontFamily: {
        sans: ['Montserrat', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
      },
    },
  },
  plugins: [],
}
