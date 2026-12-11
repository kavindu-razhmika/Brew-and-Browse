/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        espresso: {
          DEFAULT: '#3C2A21',
          dark: '#2A1D17',
          light: '#523B2F',
        },
        latte: {
          DEFAULT: '#C8A27A',
          light: '#DFC6AB',
          dark: '#A67E56',
          muted: '#F3EAE0',
        },
        cream: {
          DEFAULT: '#FAF7F2',
          dark: '#F1EBE1',
        },
        charcoal: {
          DEFAULT: '#1E1E1E',
          muted: '#57534E',
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', 'Georgia', 'serif'],
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        warm: '0 10px 30px -10px rgba(60, 42, 33, 0.12)',
        'warm-lg': '0 20px 45px -12px rgba(60, 42, 33, 0.18)',
        'warm-sm': '0 4px 14px -4px rgba(60, 42, 33, 0.08)',
      },
      borderRadius: {
        card: '16px',
        btn: '12px',
      },
    },
  },
  plugins: [],
};
