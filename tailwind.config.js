/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#080b33",
        // The Evolution tokens
        midpurple: "#8b9bfb",
        surface: "#f8f8fb",
        hairline: "#ececf2",
        "chip-active": "#f5edff",
        "ink-disabled": "#c7c7d1",
      },
    },
  },
  plugins: [],
};
