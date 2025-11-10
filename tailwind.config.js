/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Dancing Script"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        primary: {
          red: '#ef4444',
        }
      }
    },
  },
  plugins: [],
}