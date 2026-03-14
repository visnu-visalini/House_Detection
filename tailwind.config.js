/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#ff385c",
          strong: "#e31c5f",
          soft: "#ffe8ee",
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Segoe UI"', 'sans-serif'],
      },
      boxShadow: {
        airy: "0 24px 60px rgba(20, 18, 26, 0.08)",
        accent: "0 18px 38px rgba(255, 56, 92, 0.18)",
      },
      backgroundImage: {
        "hero-glow":
          "radial-gradient(circle at top, rgba(255,56,92,0.14), transparent 45%)",
      },
    },
  },
  plugins: [],
};
