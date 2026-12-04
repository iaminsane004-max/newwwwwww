/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Playfair Display", "ui-serif", "Georgia", "serif"],
        handwritten: ["Caveat", "cursive"],
        script: ["Dancing Script", "cursive"],
      },
      colors: {
        maroon: "#550000",
      },
    },
  },
  plugins: [],
};
