/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class', // enables dark mode toggle
  content: [
    './app/**/*.{js,ts,jsx,tsx}',      // scan all JS/TS files in app folder
    './pages/**/*.{js,ts,jsx,tsx}',    // if you use pages folder
    './components/**/*.{js,ts,jsx,tsx}'// scan components
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};
