/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["*"],
  theme: {
    extend: {
      animation:{
        'effect': 'effect .1s linear 1'
      },
      keyframes:{
        effect: {
          '0%,':{
            opacity:'0'
            
          },
          '75%, 100%':{
            transform: 'scale(50)',
            opacity:'0',
            
          }

        }
      }
    },
  },
  plugins: [],
}

