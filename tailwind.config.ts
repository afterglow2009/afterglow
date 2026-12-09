import type { Config } from 'tailwindcss'

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        'deep-space': '#080817',
        'midnight-purple': '#17112D',
        'galaxy-blue': '#171F45',
        'nebula-purple': '#7452B8',
        'soft-lavender': '#BBA5FF',
        starlight: '#F2EDFF',
      },
      borderRadius: { glass: '20px' },
      backdropBlur: { glass: '12px' },
      boxShadow: {
        glass:
          '0 8px 32px rgba(0,0,0,0.37), inset 0 1px 0 rgba(255,255,255,0.08)',
        glow: '0 0 24px rgba(187,165,255,0.35)',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['"Cormorant Garamond"', 'serif'],
      },
      keyframes: {
        'gradient-shift': {
          '0%,100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        'float-slow': {
          '0%,100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        'pulse-glow': {
          '0%,100%': { boxShadow: '0 0 12px rgba(187,165,255,0.25)' },
          '50%': { boxShadow: '0 0 28px rgba(187,165,255,0.5)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '20%, 60%': { transform: 'translateX(-6px)' },
          '40%, 80%': { transform: 'translateX(6px)' },
        },
      },
      animation: {
        'gradient-shift': 'gradient-shift 22s ease infinite',
        'float-slow': 'float-slow 7s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 3s ease-in-out infinite',
        shake: 'shake 0.4s ease-in-out',
      },
    },
  },
  plugins: [],
} satisfies Config