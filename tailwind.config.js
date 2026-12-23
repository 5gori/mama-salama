/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        mama: {
          rose: '#C45C6A',
          deep: '#1A1214',
          burgundy: '#6B2D3C',
          cream: '#F7F0EA',
          gold: '#D4A574',
          soft: '#FDF8F6',
          warm: '#3D2428',
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Fraunces', 'serif'],
      },
    },
  },
  plugins: [],
};
