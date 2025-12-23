/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Epic Tech Brand Colors
        'epic': {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c3d66',
          950: '#051e3e',
        },
        // Accent Colors
        'neon': {
          pink: '#ff006e',
          purple: '#8338ec',
          cyan: '#00d9ff',
          lime: '#00ff41',
          orange: '#ff6b35',
        },
        // Neutral Colors
        'neutral': {
          50: '#f9fafb',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#1f2937',
          900: '#111827',
          950: '#030712',
        },
      },
      backgroundImage: {
        'gradient-epic': 'linear-gradient(135deg, #0ea5e9 0%, #8338ec 100%)',
        'gradient-neon': 'linear-gradient(135deg, #ff006e 0%, #00d9ff 100%)',
        'gradient-dark': 'linear-gradient(135deg, #1f2937 0%, #111827 100%)',
        'gradient-light': 'linear-gradient(135deg, #f9fafb 0%, #f3f4f6 100%)',
      },
      boxShadow: {
        'epic': '0 20px 25px -5px rgba(14, 165, 233, 0.1)',
        'epic-lg': '0 25px 50px -12px rgba(14, 165, 233, 0.15)',
        'neon': '0 0 20px rgba(255, 0, 110, 0.5)',
        'neon-lg': '0 0 40px rgba(255, 0, 110, 0.7)',
      },
      animation: {
        'pulse-epic': 'pulse-epic 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 2s ease-in-out infinite',
        'float': 'float 3s ease-in-out infinite',
        'slide-in': 'slide-in 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'bounce-slow': 'bounce 3s infinite',
      },
      keyframes: {
        'pulse-epic': {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.5' },
        },
        'glow': {
          '0%, 100%': { boxShadow: '0 0 5px rgba(14, 165, 233, 0.5)' },
          '50%': { boxShadow: '0 0 20px rgba(14, 165, 233, 0.8)' },
        },
        'float': {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'slide-in': {
          'from': { transform: 'translateX(-100%)', opacity: '0' },
          'to': { transform: 'translateX(0)', opacity: '1' },
        },
        'fade-in': {
          'from': { opacity: '0' },
          'to': { opacity: '1' },
        },
      },
      fontFamily: {
        'sans': ['Inter', 'system-ui', 'sans-serif'],
        'mono': ['Fira Code', 'monospace'],
        'display': ['Space Grotesk', 'sans-serif'],
      },
      fontSize: {
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.5rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1' }],
        '6xl': ['3.75rem', { lineHeight: '1' }],
        '7xl': ['4.5rem', { lineHeight: '1' }],
      },
      spacing: {
        '128': '32rem',
        '144': '36rem',
      },
      borderRadius: {
        'epic': '12px',
        'epic-lg': '16px',
        'epic-xl': '20px',
      },
      transitionDuration: {
        '250': '250ms',
        '350': '350ms',
        '400': '400ms',
      },
      backdropBlur: {
        'epic': '10px',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms'),
    require('@tailwindcss/typography'),
    // Custom plugin for glass morphism
    function ({ addComponents }) {
      addComponents({
        '.glass': {
          '@apply bg-white/30 dark:bg-black/30 backdrop-blur-epic border border-white/20 dark:border-white/10': {},
        },
        '.glass-dark': {
          '@apply bg-black/40 backdrop-blur-epic border border-white/10': {},
        },
        '.btn-epic': {
          '@apply px-6 py-3 rounded-epic font-semibold transition-all duration-250 hover:shadow-epic active:scale-95': {},
        },
        '.btn-epic-primary': {
          '@apply btn-epic bg-gradient-epic text-white hover:shadow-epic-lg': {},
        },
        '.btn-epic-secondary': {
          '@apply btn-epic bg-neutral-200 dark:bg-neutral-700 text-neutral-900 dark:text-white hover:bg-neutral-300 dark:hover:bg-neutral-600': {},
        },
        '.card-epic': {
          '@apply bg-white dark:bg-neutral-800 rounded-epic-lg shadow-lg p-6 transition-all duration-250 hover:shadow-epic': {},
        },
        '.input-epic': {
          '@apply w-full px-4 py-3 rounded-epic border border-neutral-300 dark:border-neutral-600 bg-white dark:bg-neutral-800 text-neutral-900 dark:text-white placeholder-neutral-500 dark:placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-epic-500 focus:border-transparent transition-all duration-250': {},
        },
      })
    },
  ],
}
