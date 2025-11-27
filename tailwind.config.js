/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'tb-orange': '#FF5000',
        'tb-orange-hover': '#ff6a00',
        'tb-bg': '#f4f4f4',
        'tb-red': '#ff0036',
      },
      fontFamily: {
        sans: [
          'Alibaba PuHuiTi',
          '-apple-system',
          'BlinkMacSystemFont',
          '"Segoe UI"',
          'Roboto',
          '"Helvetica Neue"',
          'Arial',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
}
