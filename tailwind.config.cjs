/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
    extend: {
      colors: {
        "cosmic-deep": "#020617",
        "cosmic-mid": "#02081f",
        "cosmic-light": "#1f2937",
        "aurora-blue": "#38bdf8",
        "aurora-pink": "#f472b6",
        "aurora-gold": "#facc15",
        "alert-red": "#f97373",
      },
      boxShadow: {
        "cosmic-card": "0 20px 60px rgba(15,23,42,0.85)",
        "cosmic-soft": "0 0 40px rgba(56,189,248,0.3)",
      },
      borderRadius: {
        xl2: "1.25rem",
      },
      backdropBlur: {
        18: "18px",
      },
    },
  },
  plugins: [],
};

