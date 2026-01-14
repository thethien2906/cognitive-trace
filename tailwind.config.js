/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",

  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        background: {
          light: "#ffffff",
          dark: "#0f172a",
        },
        foreground: {
          light: "#0f172a",
          dark: "#e5e7eb",
        },
        primary: {
          light: "#2563eb",
          dark: "#60a5fa",
        },
      },
    },
  },

  plugins: [],
};
