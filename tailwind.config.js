/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./App.{js,ts,tsx}",
    "./components/**/*.{js,ts,tsx}",
    "./app/**/*.{js,jsx,ts,tsx}",
    "./modules/**/*.{js,jsx,ts,tsx}",
    "./presentations/**/*.{js,jsx,ts,tsx}",
  ],

  presets: [require("nativewind/preset")],
  theme: {
    extend: {
      colors: {
        primary: "#33A798",
        secondary: "#065E53",
        tertiary: "#E3FBF7",
        accent: "#50E3C2",
        darkBackground: "#171C1A",
      },
      height: {
        headerHeight: "90px",
      },
      padding: {
        headerHeight: "90px",
      },
      boxShadow: {
        soft: "0 0 1px 0 rgba(0,0,0,0.2)",
        softWhite: "0 0 1px 0 rgba(255,255,255,0.1)",
        dark: "0 0 12px 0 rgba(0,0,0,0.1), 0 0 4px 0 rgba(0,0,0,0.15)",
      },
    },
  },
  plugins: [],
}
