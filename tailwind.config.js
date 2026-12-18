// /** @type {import('tailwindcss').Config} */
// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//     theme: {
//     extend: {
//       keyframes: {
//         fadeIn: {
//           "0%": { opacity: 0.1 },
//           "100%": { opacity: 1 },
//         },
//       },
//       animation: {
//         fadeIn: "fadeIn 1s ease-in-out",
//       },
//         fontFamily: {
//         young: ['"Young Serif"', 'serif'],
//       },
//     },
//   },
//   plugins: [],
// }

// export default {
//   content: [
//     "./index.html",
//     "./src/**/*.{js,ts,jsx,tsx}",
//   ],
//   theme: {
//     extend: {
//       keyframes: {
//         fadeIn: {
//           "0%": { opacity: 0.1 },
//           "100%": { opacity: 1 },
//         },
//       },
//       animation: {
//         fadeIn: "fadeIn 1s ease-in-out",
//       },
//       fontFamily: {
//         sans: ['"Cairo"', "system-ui", "sans-serif"],
//       },
//     },
//   },
//   plugins: [],
// }
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      keyframes: {
        fadeIn: {
          "0%": { opacity: 0.1 },
          "100%": { opacity: 1 },
        },
        heroFade: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        heroImg: {
          "0%": { opacity: 0, transform: "scale(0.97)" },
          "100%": { opacity: 1, transform: "scale(1)" },
        },
      },
      animation: {
        fadeIn: "fadeIn 1s ease-in-out",
        heroFade: "heroFade 0.55s cubic-bezier(0.25,0.1,0.25,1) both",
        heroImg: "heroImg 0.7s cubic-bezier(0.25,0.1,0.25,1) 0.15s both",
      },
      fontFamily: {
        sans: ['"Cairo"', "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
}