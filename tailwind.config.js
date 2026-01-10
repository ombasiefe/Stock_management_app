/** @type {import('tailwindcss').Config} */
export default {
  corePlugins: {
    preflight: false, // 🚫 disables Tailwind's CSS reset
  },
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
}

