/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: "#FF7A00",
        cream: "#FFF8EE",
        leaf: "#2E7D32",
        charcoal: "#1F2937",
      },
      boxShadow: {
        premium: "0 10px 35px -15px rgba(0, 0, 0, 0.25)",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "fruit-hero":
          "radial-gradient(circle at 20% 20%, rgba(255, 122, 0, 0.2), transparent 40%), radial-gradient(circle at 80% 0%, rgba(46, 125, 50, 0.2), transparent 35%), linear-gradient(135deg, #fff8ee 0%, #ffffff 55%)",
      },
    },
  },
  plugins: [],
};
