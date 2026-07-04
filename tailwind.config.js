/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Light mode palette
        primary: { DEFAULT: '#2E8B57', dark: '#66D17A' },
        secondary: { DEFAULT: '#F4A261', dark: '#F6B26B' },
        accent: { DEFAULT: '#8E44AD', dark: '#C084FC' },
        bgLight: '#F8F9FA',
        bgDark: '#121212',
        surfaceDark: '#1E1E1E',
        textLight: '#1F2937',
        textDark: '#F5F5F5',
      },
      fontFamily: {
        display: ['"Playfair Display"', 'serif'],
        sans: ['"Poppins"', 'sans-serif'],
      },
      animation: {
        float: 'float 6s ease-in-out infinite',
        'float-slow': 'float 9s ease-in-out infinite',
        'float-fast': 'float 4s ease-in-out infinite',
        'spin-slow': 'spin 12s linear infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%': { transform: 'translateY(-22px) rotate(8deg)' },
        },
      },
      boxShadow: {
        soft: '0 10px 40px -10px rgba(0,0,0,0.15)',
        glow: '0 0 25px rgba(46,139,87,0.35)',
      },
    },
  },
  plugins: [],
}

