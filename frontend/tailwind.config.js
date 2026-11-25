const c = (v) => `rgb(var(--${v}) / <alpha-value>)`;

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: c('bg'),
        surface: c('surface'),
        ink: c('ink'),
        muted: c('muted'),
        rose: c('rose'),
        powder: c('powder'),
        line: c('line'),
        glow: c('glow'),
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['"Hanken Grotesk"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { arch: '999px 999px 2rem 2rem' },
      boxShadow: {
        soft: '0 1px 2px rgb(var(--ink) / 0.04), 0 12px 32px -12px rgb(var(--rose) / 0.25)',
        lift: '0 2px 4px rgb(var(--ink) / 0.05), 0 24px 48px -16px rgb(var(--rose) / 0.35)',
      },
    },
  },
  plugins: [],
};
