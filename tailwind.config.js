/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,jsx}',
    './components/**/*.{js,jsx}',
    './app/**/*.{js,jsx}',
  ],
  theme: {
    extend: {
      colors: {
        'primary-dark': '#1A1A1D',
        'primary-gray': '#2D2D30',
        'accent-orange': '#F49B5C',
        'accent-orange-dark': '#E07B3C',
        'accent-orange-light': '#FFB27D',
        'text-white': '#FFFFFF',
        'text-gray': '#CCCCCC',
        'bg-light': '#F5F5F5',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
