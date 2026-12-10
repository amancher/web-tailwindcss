/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./*.{html,js}"],
  theme: {
    extend: {
      colors: {
        "color-gray": "#4f4846",
        "color-white": "#fdf8f5",
        "color-accent": "#072440",
        "color-accent2": "#0b4470",
        "color-primary-dark": "#cb845a",
        "color-primary-light": "#e8cebf",

      }
    },
    fontFamily:{
      Aleo:["Aleo", 'serif']
  },
    container: {
      center: true,
      padding: {
        default: '20px',
        md: '50px'
      }
    }
  },
  plugins: [
    require('@tailwindcss/forms'),
  ],
}