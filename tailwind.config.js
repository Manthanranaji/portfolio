/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./pages/**/*.{js,jsx}",
      "./components/**/*.{js,jsx}"
    ],
    theme: {
      extend: {
        keyframes: {
          colorCycle: {
            '0%':   {boxShadow: '0 0 35px #f5e6cc' }, // purple
            '25%':  {boxShadow: '0 0 35px #ffffc5' }, // blue
            '50%':  {boxShadow: '0 0 35px #adebb3' }, // cyan
            '75%':  {boxShadow: '0 0 35px #560591' }, // red
            '100%': {  boxShadow: '0 0 35px #999B9B' }, // back to purple
          }
        },
        animation: {
          colorCycle: 'colorCycle 10s linear infinite',
        }
      },
    },
    plugins: [],
  }
  