/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'amazon-dark': '#131921',
        'amazon-nav': '#232F3E',
        'amazon-yellow': '#F0C040',
        'amazon-yellow-hover': '#F3D079',
        'amazon-light': '#FEBD69',
        'amazon-blue': '#007185',
      },
    },
  },
  plugins: [],
}
