/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      colors: {
        'crunch-red': '#E42338',
        'crunch-yellow': '#FFD700',
        'crunch-black': '#0A0A0A',
        'crunch-dark': '#111111',
        'crunch-card': '#1A1A1A',
        'crunch-border': '#2A2A2A',
        'crunch-muted': '#888888',
      },
    },
  },
  plugins: [],
}
