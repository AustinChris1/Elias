/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#1e2029",
        "bg-dark": "#181a21",
        "bg-card": "#252734",
        accent: "#9b59b6",
        "accent-light": "#c084fc",
        "text-primary": "#e2e2e8",
        "text-muted": "#8b8d9e",
        "border-c": "#3a3d4e",
      },
      fontFamily: {
        fira: ["'Fira Code'", "monospace"],
      },
      maxWidth: {
        container: "1100px",
      },
    },
  },
  plugins: [],
};