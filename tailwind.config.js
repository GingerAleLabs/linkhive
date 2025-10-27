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
        neutralDark:'#B09966',
        textColor:"#131313"
      },
    },
  },
  plugins: [],
};
