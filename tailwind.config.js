/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          from: '#2563eb',
          to: '#7c3aed',
        },
      },
      boxShadow: {
        card: '0 16px 40px -30px rgba(30, 41, 59, 0.45)',
      },
    },
  },
  plugins: [],
}
