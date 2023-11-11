/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./utils/**/*.{js,ts,jsx,tsx,mdx}",
    "./node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    dark: "class",
    screens: {
      xs: "320px",
      375: "375px",
      sm: "500px",
      md: "769px",
      lg: "1128px",
      xl: "1440px",
    },
    colors: {
      accent: {
        DEFAULT: "#EA4E43",
        light: "rgba(217, 87, 33, 0.13)",
      },
      primary: "#FFFFFF",
      black: {
        light: "#283646",
        DEFAULT: "#050505",
      },
      textBody: "#818181",
      "gray-dark": "hsl(0, 0, 0, 77%)",
      gray: "#8492a6",
      "gray-light": "#d3dce6",
      light: "#F8F6FB",
    },
    fontSize: {
      xs: "0.75rem",
      sm: "0.875rem",
      md: "16px",
      lg: "2.125rem",
      xg: "3.125rem",
      h1: "50px",
      h2: "45px",
      h3: "35px",
      h4: "25px",
      h5: "20px",
    },
    extend: {
      fontSize: {
        "4xl": "2.25rem",
      },
      fontWeight: {
        bold: "800",
      },
      minHeight: {
        "min-height": "calc(100vh - 100px)",
      },
    },
    darkMode: "class",
  },
  plugins: [],
};
