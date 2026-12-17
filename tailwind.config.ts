import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#3b5703',
          light: '#537a04',
          dark: '#253602',
          accent: '#e6c27a',
          surface: '#f9f9f6',
        }
      },
      fontFamily: {
        serif: ['var(--font-playfair)', 'serif'],
        sans: ['var(--font-inter)', 'sans-serif'],
      },
      spacing: {
        '2xs': '0.25rem',
        '3xs': '0.125rem'
      }
    }
  },
  plugins: []
};

export default config;