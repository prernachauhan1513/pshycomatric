/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', '-apple-system', 'sans-serif'],
        display: ['"Space Grotesk"', '"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        ink: {
          950: '#0b1020',
          900: '#111827',
          700: '#334155',
          500: '#64748b',
        },
        brand: {
          50: '#eef4ff',
          100: '#dce8ff',
          500: '#3b66f5',
          600: '#2b50e0',
          700: '#223db8',
        },
      },
    },
  },
  plugins: [],
};
