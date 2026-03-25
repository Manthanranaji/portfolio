/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
      "./pages/**/*.{js,jsx}",
      "./components/**/*.{js,jsx}"
    ],
    theme: {
      extend: {
        keyframes: {
          fadeInUp: {
            '0%': { opacity: '0', transform: 'translateY(20px)'},
            '100%': { opacity: '1', transform: 'translateY(0px)'}, 
          }
        },
        fontFamily: {
          heading: ['Syne', 'sans-serif'],
          body: ['Manrope', 'sans-serif'],
          bebas: ['"Bebas Neue"', 'sans-serif'],
          playfair: ['"Playfair Display"', 'serif'],
          inter: ['Inter', 'sans-serif'],
        },
        
      },
      animation: {
        fadeInUp: "fadeInUp 0.5s ease-out forwards"
      }
    },
    plugins: [],
  }
  