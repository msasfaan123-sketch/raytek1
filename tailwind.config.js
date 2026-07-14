/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        "raytek-black": "#0B0B0B", // primary background
        "raytek-graphite": "#1A1A1A", // secondary background
        "raytek-silver": "#E5E5E5", // primary text
        "raytek-orange": "#FF7A00", // accent — buttons, hover, highlights only
      },
      fontFamily: {
        sans: ["Space Grotesque", "Inter", "Helvetica Neue", "Arial", "sans-serif"],
        orbitron: ["Orbitron", "sans-serif"],
        space: ["Space Grotesque", "sans-serif"],
      },
      boxShadow: {
        "glow-orange": "0 0 28px 4px rgba(255,122,0,0.45)",
      },
    },
  },
  plugins: [],
};
