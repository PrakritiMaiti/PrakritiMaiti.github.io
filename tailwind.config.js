/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: {
          950: '#05080f',
          900: '#070c17',
          800: '#0b1120',
          700: '#111a2e'
        },
        accent: {
          DEFAULT: '#2dd4bf',
          soft: '#5eead4',
          deep: '#0d9488'
        }
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace']
      },
      maxWidth: {
        content: '72rem'
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' }
        },
        shimmer: {
          '0%': { backgroundPosition: '0% 50%' },
          '100%': { backgroundPosition: '200% 50%' }
        },
        'pulse-ring': {
          '0%': { transform: 'scale(0.9)', opacity: '0.7' },
          '70%': { transform: 'scale(1.6)', opacity: '0' },
          '100%': { transform: 'scale(1.6)', opacity: '0' }
        },
        // Draws the eye to the primary contact channels without being loud.
        attention: {
          '0%, 100%': {
            borderColor: 'rgba(255,255,255,0.1)',
            boxShadow: '0 0 0 0 rgba(45,212,191,0)'
          },
          '50%': {
            borderColor: 'rgba(45,212,191,0.55)',
            boxShadow: '0 0 16px 1px rgba(45,212,191,0.35)'
          }
        }
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        shimmer: 'shimmer 6s linear infinite',
        'pulse-ring': 'pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        attention: 'attention 2.6s ease-in-out infinite'
      }
    }
  },
  plugins: []
}
