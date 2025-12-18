/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pixel: ['Galmuri11', 'monospace'],
      },
      colors: {
        pixel: {
          bg: '#0f0f0f',
          card: '#1a1a1a',
          border: '#00ff00',
          text: '#e0e0e0',
          accent: '#00ff00',
        }
      }
    },
  },
  plugins: [],
}


