/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./*.html",
    "./src/**/*.html",
    "./js/**/*.js"
  ],
  theme: {
    extend: {
      colors: {
        "dark-bg": "#111318",
        "text-main": "#F5F5F5",
        "dark-card": "#1A1D24",
        "dark-border": "#2A2E37",
        "text-muted": "#9CA3AF",
        "accent": "#A3E635",
        "accent-hover": "#BEF264"
      }
    }
  },
  plugins: [],
}