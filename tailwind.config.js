/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cyber: {
          blue: '#00e5ff',
          neon: '#38bdf8',
          deep: '#0a1128',
          card: 'rgba(255, 255, 255, 0.72)',
          darkcard: 'rgba(15, 23, 42, 0.65)',
          gold: '#f59e0b',
          amber: '#fbbf24',
          emerald: '#10b981',
          teal: '#14b8a6',
        }
      },
      fontFamily: {
        sans: ['Prompt', 'Sarabun', 'system-ui', 'sans-serif'],
        sarabun: ['Sarabun', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      animation: {
        'float-1': 'float 6s ease-in-out infinite',
        'float-2': 'float 7.5s ease-in-out 1.2s infinite',
        'float-3': 'float 8.5s ease-in-out 2.5s infinite',
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'glow': 'glow 3s ease-in-out infinite alternate',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%': { transform: 'translateY(-10px) rotate(0.4deg)' },
        },
        glow: {
          '0%': { filter: 'drop-shadow(0 0 10px rgba(56, 189, 248, 0.4))' },
          '100%': { filter: 'drop-shadow(0 0 24px rgba(56, 189, 248, 0.85))' },
        }
      }
    },
  },
  plugins: [],
}
