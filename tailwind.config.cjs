/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      fontFamily: {
        sans: ['"Be Vietnam Pro"', 'sans-serif'],
        artistic: ['"Dancing Script"', 'cursive'],
      },

      colors: {
        rose: {
          50: '#fff1f2',
          100: '#ffe4e6',
          200: '#fecdd3',
          300: '#fda4af',
          400: '#fb7185',
          500: '#f43f5e',
          900: '#881337',
        },
        gold: {
          light: '#F9F1E6',
          DEFAULT: '#D4AF37',
          rich: '#bf953f',
          glow: '#fcf6ba',
        },
      },

      backgroundImage: {
        "soft-glow":
          "radial-gradient(circle at center, rgba(255,228,230,0.8) 0%, rgba(255,255,255,0) 70%)",

        // Gradient chữ vàng cao cấp
        "gold-text":
          "linear-gradient(to right, #bf953f, #fcf6ba, #bf953f)",

        // Hiệu ứng radial sáng logo
        "radial-gold":
          "radial-gradient(circle, rgba(255,254,196,0.8) 0%, rgba(255,255,255,0) 60%)",
      },

      keyframes: {
        shine: {
          "0%": { backgroundPosition: "0% 50%" },
          "100%": { backgroundPosition: "200% 50%" },
        },
      },

      animation: {
        shine: "shine 3s linear infinite",
      },
    },
  },

  plugins: [],
};
