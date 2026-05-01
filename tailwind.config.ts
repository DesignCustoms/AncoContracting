import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fdfcfb',
          100: '#f9f7f4',
          200: '#f2ede7',
          300: '#e8dfd5',
          400: '#d9cbb9',
          500: '#c4b5a0',
          600: '#a89682',
          700: '#8a7a68',
          800: '#6b5f52',
          900: '#4a4139',
          950: '#2a241f',
        },
        trust: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#172554',
        },
        accent: {
          light: '#d9cbb9',
          DEFAULT: '#c4b5a0',
          dark: '#8a7a68',
        },
      },
      fontFamily: {
        sans: ['Merriweather', 'Georgia', 'serif'],
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
      },
    },
  },
  plugins: [],
};
export default config;
