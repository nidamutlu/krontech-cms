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
        // Brand: signature electric cyan — datacentre / security console vibe
        brand: {
          50:  '#ecfeff',
          100: '#cffafe',
          200: '#a5f3fc',
          300: '#67e8f9',
          400: '#22d3ee',
          500: '#06b6d4',
          600: '#0891b2',
          700: '#0e7490',
          800: '#155e75',
          900: '#164e63',
          950: '#083344',
        },
        // Secondary — deep electric blue for gradients/accents
        electric: {
          400: '#3b82f6',
          500: '#2563eb',
          600: '#1d4ed8',
          700: '#1e40af',
          900: '#1e3a8a',
        },
        // Neutral ink — cool near-black scale
        ink: {
          50:  '#f5f7fa',
          100: '#e8ecf2',
          200: '#cbd2dd',
          300: '#9aa3b2',
          400: '#6b7384',
          500: '#4b5366',
          600: '#373d4d',
          700: '#262b38',
          800: '#181c26',
          900: '#0e1117',
          950: '#06080d',
        },
        // Signal accent — green for "secure / live"
        signal: {
          400: '#4ade80',
          500: '#22c55e',
        },
      },
      boxShadow: {
        'glow-brand': '0 0 80px -12px rgba(34, 211, 238, 0.45)',
        'glow-electric': '0 0 60px -10px rgba(59, 130, 246, 0.40)',
        'card': '0 18px 60px -22px rgba(6, 8, 13, 0.85)',
        'inner-line': 'inset 0 1px 0 0 rgba(255, 255, 255, 0.06)',
      },
      backgroundImage: {
        'grid-pattern':
          "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)",
        'grid-pattern-dense':
          "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
        'radial-fade':
          'radial-gradient(ellipse 80% 50% at 50% 0%, rgba(34, 211, 238, 0.18), transparent 60%)',
        'radial-electric':
          'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59, 130, 246, 0.25), transparent 70%)',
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
