/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        primary: '#3b82f6',
        secondary: '#1e293b',
        accent: '#f59e0b',
        // Custom color system as per specification
        slate: {
          50: '#f8fafc',
          100: '#f1f5f9',
          200: '#e2e8f0',
          300: '#cbd5e1',
          400: '#94a3b8',
          500: '#64748b',
          600: '#475569',
          700: '#334155',
          800: '#1e293b',
          900: '#0f172a',
          950: '#020617'
        },
        blue: {
          400: '#60a5fa',
          500: '#3b82f6'
        },
        violet: {
          400: '#a78bfa',
          500: '#8b5cf6'
        },
        purple: {
          400: '#c084fc',
          500: '#a855f7'
        },
        green: {
          400: '#4ade80',
          500: '#22c55e'
        },
        yellow: {
          400: '#facc15',
          500: '#eab308'
        }
      },
      fontFamily: {
        sans: ['Inter', 'SF Pro', 'system-ui', '-apple-system', 'sans-serif'],
      },
      animation: {
        'pulse': 'pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}

