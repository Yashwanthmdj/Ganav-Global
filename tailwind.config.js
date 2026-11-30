/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: '#12372A',
        ink: '#0B1F17',
        ivory: '#F8F6EF',
        gold: '#C4A46B',
        olive: '#78866B',
        mute: '#3E5146',
      },
      fontFamily: {
        sans: ['Inter', 'Helvetica Neue', 'Arial', 'sans-serif'],
        display: ['Manrope', 'Avenir Next', 'Trebuchet MS', 'sans-serif'],
      },
      boxShadow: {
        lift: '0 24px 60px rgba(11, 31, 23, 0.12)',
      },
    },
  },
  plugins: [],
}
