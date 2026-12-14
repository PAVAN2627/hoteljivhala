/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#1B3426',
          dark: '#112218',
          light: '#2A4D39',
        },
        olive: {
          DEFAULT: '#5E7142',
          light: '#7C8F5E',
        },
        cream: {
          DEFAULT: '#FAF6EE',
          dark: '#F1E9DA',
        },
        earth: {
          DEFAULT: '#4B3425',
          dark: '#332217',
          light: '#6B4E3B',
        },
        terra: {
          DEFAULT: '#B55835',
          dark: '#944427',
          light: '#CE7654',
        },
        brass: {
          DEFAULT: '#C4913B',
          light: '#DDB05C',
        },
      },
      fontFamily: {
        display: ['Fraunces', '"Noto Serif Devanagari"', 'serif'],
        body: ['"Noto Sans Devanagari"', 'sans-serif'],
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.7s ease-out both',
        'slow-zoom': 'slow-zoom 18s ease-in-out infinite alternate',
      },
    },
  },
  plugins: [],
};
