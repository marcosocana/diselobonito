import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
    './lib/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        blush: {
          50: '#fff6f4',
          100: '#fde9e3',
          200: '#f7d1ca',
          300: '#efb3aa',
          400: '#e0948e',
          500: '#cd746d',
          600: '#b35a56',
          700: '#8f4645',
          800: '#6f3839',
          900: '#4f292b',
        },
        cream: {
          50: '#fffdf9',
          100: '#fcf5ed',
          200: '#f5e8d7',
          300: '#e8d2b7',
          400: '#dcb892',
          500: '#cea06f',
          600: '#bb8454',
          700: '#946542',
          800: '#6f4b33',
          900: '#4d3426',
        },
        mauve: {
          50: '#faf6f8',
          100: '#f1e6ec',
          200: '#e2ccd7',
          300: '#cfadc0',
          400: '#b88aa3',
          500: '#9e6e86',
          600: '#84586e',
          700: '#684457',
          800: '#4d313f',
          900: '#342028',
        },
        ink: '#261d1c',
        sand: '#f7efe7',
        champagne: '#f3e2cf',
        gold: '#d6b58a',
      },
      boxShadow: {
        soft: '0 24px 70px rgba(48, 28, 27, 0.12)',
        panel: '0 18px 54px rgba(89, 51, 49, 0.14)',
      },
      fontFamily: {
        serif: ['var(--font-serif)'],
        sans: ['var(--font-sans)'],
      },
      backgroundImage: {
        'hero-mesh':
          'radial-gradient(circle at 20% 20%, rgba(255,255,255,0.85), transparent 28%), radial-gradient(circle at 80% 0%, rgba(209,173,163,0.25), transparent 26%), linear-gradient(135deg, rgba(255,247,242,1) 0%, rgba(246,231,223,1) 48%, rgba(244,234,228,1) 100%)',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-8px)' },
        },
        shimmer: {
          '0%': { opacity: '0.45' },
          '50%': { opacity: '0.8' },
          '100%': { opacity: '0.45' },
        },
      },
      animation: {
        float: 'float 8s ease-in-out infinite',
        shimmer: 'shimmer 6s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

export default config;
