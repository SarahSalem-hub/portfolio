/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./sections/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primaryGrey: "var(--primaryGrey)",
        secondaryRosyPink: "var(--secondaryRosyPink)",
        secondaryPeachOrange: "var(--secondaryPeachOrange)",
      },
      fontFamily: {
        fredoka: ["'Fredoka One'", "Fredoka", "cursive", "sans-serif"],
        sacramento: ["Sacramento", "cursive"],
        pressStart: ["'Press Start 2P'", "monospace"],
        edu: ["'Edu NSW ACT Foundation'", "cursive"],
        syncopate: ["Syncopate", "sans-serif"],
        tomorrow: ["Tomorrow", "sans-serif"],
        shantell: ["'Shantell Sans'", "cursive"],
      },
      keyframes: {
        swing: {
          "20%": { transform: "rotate3d(0, 0, 1, 15deg)" },
          "40%": { transform: "rotate3d(0, 0, 1, -10deg)" },
          "60%": { transform: "rotate3d(0, 0, 1, 5deg)" },
          "80%": { transform: "rotate3d(0, 0, 1, -5deg)" },
          "100%": { transform: "rotate3d(0, 0, 1, 0deg)" },
        },
        pulseCustom: {
          "0%": { transform: "scale3d(1, 1, 1)" },
          "50%": { transform: "scale3d(1.1, 1.1, 1.1)" },
          "100%": { transform: "scale3d(1, 1, 1)" },
        },
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
      },
      animation: {
        swing: "swing 2s cubic-bezier(0.445, 0.05, 0.55, 0.95) infinite",
        pulseCustom: "pulseCustom 2s cubic-bezier(0.445, 0.05, 0.55, 0.95)",
        fadeIn: "fadeIn 1.5s ease-in-out",
      },
    },
  },
  plugins: [],
};
