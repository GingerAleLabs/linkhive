/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // VS Code + CRA files
  ],
  theme: {
    extend: {
      colors: {
        logoYellow: '#FFCC00',
        logoOrange: '#FF9D00',
        neutralLight:'#FFEFCA',
        neutralDark:'#b4aa99',
        textColor:"#131313",
        translucent:'#FFEFCA44',
        translucentOpaque:'#FFEFCA99',
      },
      fontFamily: {
        'handwriting': ['Cookie']
      },
      plugins: [require('@tailwindcss/line-clamp')],
    },
  },
  plugins: [],
};
