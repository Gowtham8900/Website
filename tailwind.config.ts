import type { Config } from 'tailwindcss';

const config: Config = {
  darkMode: ['class'],
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}', './lib/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: '#060816',
        panel: 'rgba(15,19,40,0.58)',
        neon: {
          blue: '#3B82F6',
          purple: '#8B5CF6',
          teal: '#2DD4BF'
        }
      },
      boxShadow: {
        glow: '0 0 0 1px rgba(99,102,241,.5), 0 0 30px rgba(59,130,246,.3)',
        'glow-soft': '0 10px 40px rgba(59,130,246,.2)'
      },
      backgroundImage: {
        'hero-grid': 'linear-gradient(rgba(255,255,255,.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.03) 1px, transparent 1px)'
      },
      animation: {
        float: 'float 7s ease-in-out infinite',
        'pulse-slow': 'pulse 5s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' }
        }
      }
    }
  },
  plugins: []
};

export default config;
