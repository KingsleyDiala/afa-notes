/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    dark: "class",
    screens: {
      sm: "480px",
      md: "768px",
      lg: "976px",
      xl: "1440px",
    },
    colors: {
      accent: "#EA4E43",
      primary: "#FFFFFF",
      black: "#050505",
      black2: "#283646",
      textBody: "#818181",
      "gray-dark": "hsl(0, 0, 0, 77%)",
      gray: "#8492a6",
      "gray-light": "#d3dce6",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      md: "16px",
      lg: "2.125rem",
      xg: "3.125rem",
      h1: "50px",
    },
    extend: {
      fontSize: {
        "4xl": "2.25rem",
      },
      fontWeight: {
        bold: "800",
      },
    },
  },
  plugins: [],
};