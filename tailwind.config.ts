import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        rose: {
          50: '#fdf3f4',
          100: '#f9e6e8',
          200: '#f1c8cb',
          300: '#e5a1a5',
          400: '#d87f89',
          500: '#c45e6b',
          600: '#a94753',
          700: '#833c43',
          800: '#653236',
          900: '#4c2729',
        },
        sand: '#f8efe6',
        champagne: '#f2e7d9',
        nude: '#e7d2c3',
        blush: '#f0d8d3',
        mauve: '#b99ea5',
        burgundy: '#6f3d4d',
        gold: '#d9b18f',
      },
      boxShadow: {
        soft: '0 20px 60px rgba(34, 20, 17, 0.12)',
      },
      fontFamily: {
        serif: ['Cormorant Garamond', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};

export default config;
