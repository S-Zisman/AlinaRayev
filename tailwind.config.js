/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#1B3A5C',
        sand: '#C4A882',
        sage: '#7A9E7E',
        ivory: '#F5EFE7',
        ivoryDark: '#E8DED1',
        ivoryDeep: '#D4C4B0',
        chocolate: '#3E2723',
        textMid: '#6B5744',
        textLight: '#9A8E84',
      },
      fontFamily: {
        serif: ["'Frank Ruhl Libre'", "'PT Serif'", 'Georgia', 'serif'],
        sans: ["'Heebo'", "'Segoe UI'", 'sans-serif'],
      },
    },
  },
  plugins: [],
}
