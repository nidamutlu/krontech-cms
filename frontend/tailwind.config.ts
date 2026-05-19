import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Body — clean grotesque
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        // Display — geometric, slightly editorial
        display: ['"Sora"', '"Inter"', 'system-ui', 'sans-serif'],
        // Mono — for code-like accents (tickers, IDs, telemetry)
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        // Brand: Krontech corporate blue (matches the live krontech.com
        // navy/blue identity). Token names preserved so no component edits.
        brand: {
          50:  '#eef4fb',
          100: '#d6e4f5',
          200: '#aec9ea',
          300: '#7da7da',
          400: '#4a80c5',
          500: '#2e63ab',
          600: '#234e8a',
          700: '#1d3f70',
          800: '#1a3460',
          900: '#152a4d',
          950: '#0e1c34',
        },
        // Secondary — deep corporate blue for restrained accents
        electric: {
          400: '#3b6fb5',
          500: '#2e63ab',
          600: '#234e8a',
          700: '#1d3f70',
          900: '#152a4d',
        },
        // Neutral ink — cool corporate grey scale (light-first)
        ink: {
          50:  '#f7f9fc',
          100: '#eef2f7',
          200: '#dde3ec',
          300: '#c2cad6',
          400: '#8b95a5',
          500: '#5d6675',
          600: '#414a59',
          700: '#2b3340',
          800: '#1c222c',
          900: '#11151c',
          950: '#0b0e13',
        },
        // Signal accent — restrained corporate green for "secure / live"
        signal: {
          400: '#3fae6b',
          500: '#2f9457',
        },
      },
      boxShadow: {
        'glow-brand': '0 14px 40px -18px rgba(46, 99, 171, 0.35)',
        'glow-electric': '0 14px 40px -18px rgba(35, 78, 138, 0.30)',
        'card': '0 18px 60px -22px rgba(6, 8, 13, 0.85)',
        'inner-line': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
      backgroundImage: {
        'grid-pattern':
          "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
        'grid-pattern-dense':
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        'radial-fade':
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(46, 99, 171, 0.10), transparent 60%)',
        'radial-electric':
          'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(46, 99, 171, 0.10), transparent 70%)',
      },
      animation: {
        'fade-up': 'fadeUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) both',
        'fade-in': 'fadeIn 0.5s ease-out both',
        'shimmer': 'shimmer 3s linear infinite',
        'pulse-ring': 'pulseRing 2.4s cubic-bezier(0.16, 1, 0.3, 1) infinite',
        'scan': 'scan 6s linear infinite',
        'float': 'float 7s ease-in-out infinite',
        'beam': 'beam 4s linear infinite',
        'ticker': 'ticker 40s linear infinite',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.85' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' },
        },
        scan: {
          '0%': { transform: 'translateY(-20%)' },
          '100%': { transform: 'translateY(120%)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        beam: {
          '0%': { transform: 'translateX(-100%) skewX(-12deg)' },
          '100%': { transform: 'translateX(300%) skewX(-12deg)' },
        },
        ticker: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
};

export default config;
