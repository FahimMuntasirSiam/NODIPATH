/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: '#006A4E', // Bangladesh emerald green
          dark: '#004D38',    // Darker green for hovers
          light: '#E6F4F0',   // Light green background tint
        },
        secondary: '#F42A41', // Bangladesh vivid red for emergency alerts
        gold: {
          DEFAULT: '#D4A017', // Accent warm gold
          light: '#F5E7B2',   // Soft gold tint
        },
        forest: '#0C1A14',    // Deep forest near-black
        cream: '#F7F3EE',     // Warm parchment cream
      },
      fontFamily: {
        heading: ["'Playfair Display'", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        bengali: ["'Noto Serif Bengali'", "serif"],
      },
      backgroundImage: {
        'noise-pattern': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
      boxShadow: {
        'card': '0 8px 32px rgba(0, 106, 78, 0.12)',
        'hover': '0 16px 48px rgba(0, 106, 78, 0.22)',
        'nav': '0 4px 24px rgba(0, 0, 0, 0.15)',
      }
    },
  },
  plugins: [],
}
