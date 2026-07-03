/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FBF7F0",
        forest: { DEFAULT: "#1F3D2B", deep: "#152A1E", soft: "#2E5540" },
        amber: { DEFAULT: "#E5893B", warm: "#F2A65A", deep: "#C56B24" },
        sky: { DEFAULT: "#6FB3C9", soft: "#A8D4E0" },
        ink: "#20211C",
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: "0 10px 40px -12px rgba(31,61,43,0.18)",
        lift: "0 24px 60px -20px rgba(31,61,43,0.30)",
      },
      borderRadius: { xl2: "1.75rem" },
    },
  },
  plugins: [],
};
