/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'cyber-navy': '#0A192F',
        'cyber-slate': '#8892B0',
        'cyber-light': '#CCD6F6',
        'cyber-green': '#64FFDA', 
        'cyber-dark': '#020c1b',
      },
      fontFamily: {
        mono: ['"JetBrains Mono"', 'monospace'], 
        sans: ['"Inter"', 'sans-serif'],
      },
    },
  },
  plugins: [],
}