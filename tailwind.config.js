/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        navy: {
          950: '#03091E',
          900: '#040A1E',
          800: '#081B54',
          700: '#0B2265',
          600: '#0D256E',
        },
        ice: '#F4F7FE',
        slatebg: '#EBEEF5',
      },
      boxShadow: {
        glow: '0 4px 14px rgba(37, 99, 235, 0.4)',
        card: '0 10px 30px rgba(15, 23, 42, 0.06)',
      },
      keyframes: {
        fadeUp: {
          '0%': { opacity: 0, transform: 'translateY(8px)' },
          '100%': { opacity: 1, transform: 'translateY(0)' },
        },
        twinkle: {
          '0%,100%': { opacity: 0.2 },
          '50%': { opacity: 0.9 },
        },
      },
      animation: {
        fadeUp: 'fadeUp .35s ease-out both',
        twinkle: 'twinkle 3s ease-in-out infinite',
      },
    },
  },
  plugins: [],
}
