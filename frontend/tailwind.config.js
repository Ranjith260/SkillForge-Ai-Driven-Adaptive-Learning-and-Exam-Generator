/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        syne: ['Syne', 'sans-serif'],
        figtree: ['Figtree', 'sans-serif'],
      },
      colors: {
        bg0: '#080a0f',
        bg1: '#0e1017',
        bg2: '#131720',
        bg3: '#1a2030',
        amber: '#f59e0b',
        indigo: '#818cf8',
        emerald: '#34d399',
        rose: '#f87171',
      },
    },
  },
  plugins: [],
};
