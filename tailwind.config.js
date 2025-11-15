/** @type {import('tailwindcss').Config} */
export default {
    content: [
      "./index.html",
      "./src/**/*.{vue,js,ts,jsx,tsx}", // This is the crucial line
    ],
    theme: {
      extend: {
        fontFamily: {
          inter: ['Inter', 'sans-serif'], // This adds the 'Inter' font
        },
      },
    },
    plugins: [],
  }