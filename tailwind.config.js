// tailwind.config.js
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontSize: {
        "home-heading-large": "3rem",   // 48px
        "home-heading-small": "1.75rem" // 28px
      },
      
    },
  },
  plugins: [],
}
