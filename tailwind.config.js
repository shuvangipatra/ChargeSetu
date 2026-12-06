/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        navy: {
          50: '#f3f6fb',
          100: '#e5ecf6',
          200: '#c5d5ea',
          300: '#9bb6da',
          400: '#6d94c8',
          500: '#4a76b1',
          600: '#3a5f96',
          700: '#314d7a',
          800: '#2a4164',
          900: '#0f1f38',
        },
        emerald: {
          DEFAULT: '#059669',
        },
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
