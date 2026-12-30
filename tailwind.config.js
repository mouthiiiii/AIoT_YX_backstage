/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{vue,js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        blueLight: "#EAF3F4",
        blueDark: "#63A7C8",
        blueGreen: "#7AB4BB",
        gray: "#8A8A8A",
        grayC4:"#C4C4C4",
        red: "#FF8B8B",
      },
    },
  },
  plugins: [],
};
