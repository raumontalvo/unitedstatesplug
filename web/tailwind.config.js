/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,ts,jsx,tsx}",
    "./src/app/**/*.{js,ts,jsx,tsx}",
    "./src/components/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: '#FF2D2D', // Red accent
          dark: '#0a0a0a',    // Black background
          light: '#fff',      // White
        },
      },
      fontFamily: {
        urban: [
          'Impact',
          'Oswald',
          'Arial Black',
          'sans-serif',
        ],
      },
    },
  },
  plugins: [],
};
