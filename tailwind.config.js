/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#FCFAF6',
          100: '#F8F5EF',
          200: '#F0ECE1',
          300: '#E5DFD2',
        },
        forest: {
          900: '#152119',
          800: '#1C2B21',
          700: '#243629',
          600: '#2E4635',
          500: '#3D5B46',
          100: '#E8EFEA',
          50: '#F3F7F4',
        },
        antiqueGold: {
          DEFAULT: '#8A6F3B',
          light: '#C4A968',
          dark: '#685226',
        },
        mutedGray: '#55655B',
        hairline: '#E5DFD5',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Source Sans 3"', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
