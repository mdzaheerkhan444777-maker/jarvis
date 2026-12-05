/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ivory: '#FAF8F4',
        cream: '#F3EEE6',
        sand: '#E8E0D4',
        champagne: '#C9AE85',
        gold: {
          DEFAULT: '#A8844B',
          light: '#D8C29D',
          dark: '#856636',
        },
        espresso: '#1E1A16',
        cocoa: '#3A322B',
        taupe: '#7D7368',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.22em',
        wide2: '0.14em',
      },
      boxShadow: {
        soft: '0 8px 30px -12px rgba(30, 26, 22, 0.10)',
        luxe: '0 24px 60px -20px rgba(30, 26, 22, 0.18)',
        drawer: '-20px 0 60px -20px rgba(30, 26, 22, 0.18)',
      },
      transitionTimingFunction: {
        luxe: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
      },
      animation: {
        marquee: 'marquee 32s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
      },
    },
  },
  plugins: [],
}
