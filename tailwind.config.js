/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Poppins"', "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eef4ff",
          100: "#dce9ff",
          200: "#b9d3ff",
          300: "#94bbff",
          400: "#6c9fff",
          500: "#4d86ff",
          600: "#3a6af0",
          700: "#2e53c2",
          800: "#26449a",
          900: "#1f397a",
        },
      },
    },
  },
  plugins: [],
};
