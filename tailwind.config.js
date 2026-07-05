/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#f3eee3',
        ink: '#17130e',
        vermilion: '#bf3b1b',
      },
    },
  },
  plugins: [],
}
