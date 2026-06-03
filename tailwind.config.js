/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#FAF8F2',
          100: '#F3EDE0',
          200: '#E6D8BE',
          300: '#D8C099',
          400: '#C5A880', // Champagne Gold principal
          500: '#B09166',
          600: '#93764E',
          700: '#715839',
          800: '#4F3D26',
          900: '#302416',
          DEFAULT: '#C5A880'
        },
        obsidian: {
          50: '#F9F9F9',
          100: '#F1F1F2',
          200: '#E1E2E4',
          300: '#C2C4C9',
          400: '#9EA1A9',
          500: '#7D808A',
          600: '#5E616B',
          700: '#3F414A',
          800: '#1F2025',
          900: '#0B0B0C', // Obsidian Primário
          950: '#050506'
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
        display: ['"Space Grotesk"', 'sans-serif'],
      },
      animation: {
        'float-slow': 'floatSlow 6s ease-in-out infinite',
        'pulse-subtle': 'pulseSubtle 3s ease-in-out infinite',
      },
      keyframes: {
        floatSlow: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        pulseSubtle: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' },
        }
      }
    },
  },
  plugins: [],
}
