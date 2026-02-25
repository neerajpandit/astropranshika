/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        // These keys must match the names used in @apply (e.g., bg-navy)
        navy: {
          DEFAULT: "oklch(0.12 0.025 265)",
          light: "oklch(0.16 0.03 265)",
        },
        gold: {
          DEFAULT: "oklch(0.78 0.12 75)",
        },
      },
      fontFamily: {
        cinzel: ["Inter", "sans-serif"],
        cormorant: ["Cormorant Garamond", "serif"],
      },
      backgroundImage: {
        "gold-gradient":
          "linear-gradient(135deg, oklch(0.78 0.12 75), oklch(0.65 0.1 60))",
      },

      boxShadow: {
        goldGlow:
          "0px 0px 40px oklch(0.78 0.12 75 / 0.2), 0px 20px 60px oklch(0.08 0.04 275 / 0.8)",
        goldSoft: "0px 4px 20px oklch(0.78 0.12 75 / 0.4)",
      },

      keyframes: {
        // float: {
        //   "0%, 100%": { transform: "translateY(0px)" },
        //   "50%": { transform: "translateY(-12px)" },
        // },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },

      // animation: {
      //   float: "float 6s ease-in-out infinite",
      // },
      animation: {
        float: "float 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
