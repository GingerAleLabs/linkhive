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
        neutralDark:'#B4AA99',
        neutralExtraDark:"#AD5301",
        textColor:"#131313",
        linkColor:"#FF5500",
        hoveredLinkColor:'#FF2200',
        translucent:'#FFEFCA44',
        translucentOpaque:'#FFEFCAbb',
        headerColor:"#FF7700"
      },
      fontFamily: {
        'handwriting': ['Cookie']
      },
      plugins: [require('@tailwindcss/line-clamp')],
    },
  },
  plugins: [],
};
