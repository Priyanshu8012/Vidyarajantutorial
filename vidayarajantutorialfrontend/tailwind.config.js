// tailwind.config.js
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        teal: {
          50: '#E6F7F5',
          100: '#B3EBE5',
          200: '#80DFD5',
          300: '#4DD3C5',
          400: '#26C9B8',
          500: '#1AA79A',
          600: '#158F84',
          700: '#11776E',
          800: '#0D5F58',
          900: '#094742',
        }
      }
    },
  },
  plugins: [],
}
