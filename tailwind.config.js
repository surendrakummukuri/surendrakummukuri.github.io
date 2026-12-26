/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        script: ['"Caveat"', 'cursive'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        hero: {
          bg: 'var(--bg-hero)',
          surface: 'var(--bg-hero-surface)',
          line: 'var(--border-hero)',
        },
        about: {
          bg: 'var(--bg-about)',
          deep: 'var(--bg-about-deep)',
          arch: 'var(--bg-arch)',
        },
        ink: {
          light: 'var(--ink-light)',
          muted: 'var(--ink-muted)',
          dark: 'var(--ink-dark)',
          slate: 'var(--ink-slate)',
        },
        accent: {
          blue: 'var(--accent-blue)',
          sky: 'var(--accent-sky)',
        },
      },
      boxShadow: {
        'editorial-card': '0 24px 60px -20px rgba(3, 7, 18, 0.72)',
        'arch-glow': '0 30px 70px -25px rgba(14, 99, 220, 0.45)',
      },
    },
  },
  plugins: [],
};
