/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#14213D",
          light: "#1E2F52",
          soft: "#2B3D63",
        },
        paper: "#FAF9F6",
        parchment: "#F1EFE8",
        slate: {
          DEFAULT: "#4A5568",
          light: "#8891A3",
        },
        teal: {
          DEFAULT: "#2A9D8F",
          dark: "#20796D",
          light: "#E6F3F1",
        },
        amber: {
          DEFAULT: "#E9C46A",
          light: "#FBF2DC",
        },
        coral: {
          DEFAULT: "#E76F51",
          light: "#FBEAE5",
        },
        line: "#E4E1D7",
      },
      fontFamily: {
        display: ["Fraunces", "serif"],
        body: ["Inter", "sans-serif"],
      },
    },
  },
  plugins: [],
};
