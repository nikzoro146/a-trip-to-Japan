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
        sakura: {
          50: '#FFF0F3',
          100: '#FFD6E0',
          500: '#FFB7C5',
          600: '#FF8FA3',
        },
        indigo: {
          800: '#1D3557',
          900: '#14213D',
        },
        tatami: {
          50: '#FDFBF7',
          100: '#F5F1E8',
          200: '#E8E0D0',
        },
        bamboo: {
          500: '#4A7C59',
          600: '#386646',
        }
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'sans-serif'],
        jp: ['var(--font-noto-jp)', 'sans-serif'],
      },
      boxShadow: {
        'soft': '0 4px 20px -2px rgba(29, 53, 87, 0.08)',
        'glow': '0 0 40px rgba(255, 183, 197, 0.3)',
      }
    },
  },
  plugins: [],
};
export default config;