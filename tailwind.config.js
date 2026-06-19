/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          50: '#eef5f2',
          100: '#d7e9e2',
          200: '#b0d3c5',
          300: '#82b8a4',
          400: '#549c82',
          500: '#357f67',
          600: '#256353',
          700: '#1d4f44',
          800: '#163d35',
          900: '#0f2b26',
          950: '#091a17',
        },
        sand: {
          50: '#fdfaf3',
          100: '#faf2e1',
          200: '#f3e1bd',
          300: '#e8cb91',
          400: '#dbab5e',
          500: '#cd923c',
          600: '#b3762e',
          700: '#8f5c26',
          800: '#724a24',
          900: '#5e3d21',
        },
        ink: '#10181a',
      },
      fontFamily: {
        display: ['"Fraunces"', 'serif'],
        body: ['"Inter"', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 10px 30px -10px rgba(15, 43, 38, 0.25)',
      },
    },
  },
  plugins: [],
};
