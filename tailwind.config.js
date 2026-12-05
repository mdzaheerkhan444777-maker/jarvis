/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        noir: '#0B0908',
        obsidian: '#12100D',
        ivory: '#F8F5EF',
        cream: '#F0EAE0',
        sand: '#E3D9C8',
        champagne: '#D8C29A',
        gold: {
          DEFAULT: '#B08D57',
          light: '#E6D3AF',
          dark: '#8A6A3B',
        },
        garnet: '#3B1216',
        espresso: '#171310',
        cocoa: '#3A3129',
        taupe: '#7D7164',
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        luxe: '0.26em',
        wide2: '0.16em',
        maison: '0.34em',
      },
      boxShadow: {
        soft: '0 10px 34px -14px rgba(23, 19, 16, 0.10)',
        luxe: '0 28px 70px -24px rgba(23, 19, 16, 0.22)',
        noir: '0 30px 80px -20px rgba(0, 0, 0, 0.55)',
        glow: '0 0 40px -8px rgba(216, 194, 154, 0.35)',
        drawer: '-20px 0 60px -20px rgba(11, 9, 8, 0.28)',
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
        'slow-zoom': {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(14px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        marquee: 'marquee 42s linear infinite',
        shimmer: 'shimmer 2.2s linear infinite',
        'slow-zoom': 'slow-zoom 18s ease-out forwards',
      },
    },
  },
  plugins: [],
}
