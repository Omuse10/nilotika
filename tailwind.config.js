/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        display: ['"Cormorant"', 'Georgia', 'serif'],
      },
      colors: {
        noir: {
          950: '#030303',
          900: '#0a0a0a',
          800: '#111111',
          700: '#1a1a1a',
          600: '#242424',
          500: '#2e2e2e',
          400: '#3a3a3a',
        },
        cream: {
          50: '#fdfcf9',
          100: '#f9f6f0',
          200: '#f5f0e8',
          300: '#ede5d8',
          400: '#d6c8b4',
        },
        crimson: {
          900: '#5a0010',
          800: '#7d0015',
          700: '#a0001c',
          600: '#c41230',
          500: '#d41a38',
          400: '#e8334e',
          300: '#f06070',
        },
        charcoal: {
          800: '#1c1c1c',
          700: '#252525',
          600: '#2f2f2f',
          500: '#3d3d3d',
          400: '#4a4a4a',
          300: '#5e5e5e',
        },
      },
      letterSpacing: {
        widest2: '0.2em',
        widest3: '0.3em',
        widest4: '0.4em',
      },
      animation: {
        'fade-up': 'fadeUp 0.8s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'slide-left': 'slideLeft 0.6s ease forwards',
        'slow-zoom': 'slowZoom 8s ease-in-out infinite alternate',
        'pulse-dot': 'pulseDot 2s ease-in-out infinite',
        'reveal': 'reveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'marquee': 'marquee 20s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(30px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideLeft: {
          '0%': { opacity: '0', transform: 'translateX(20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        slowZoom: {
          '0%': { transform: 'scale(1)' },
          '100%': { transform: 'scale(1.08)' },
        },
        pulseDot: {
          '0%, 100%': { opacity: '1', transform: 'scale(1)' },
          '50%': { opacity: '0.5', transform: 'scale(0.85)' },
        },
        reveal: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};
