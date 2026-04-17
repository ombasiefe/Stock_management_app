/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"], // Ensure all extensions are here
  theme: {
    extend: {},
  },
  plugins: [
    require("daisyui"), // MUST be in the plugins array
  ],
  daisyui: {
    themes: ["light", "dark", "cupcake"], // Optional: defines available themes
  },
}