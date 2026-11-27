/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        serif: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', '-apple-system', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        paper: {
          50: '#FDFCFB',
          100: '#F8F7F4',
          200: '#F1EFEA',
          300: '#E5E2DC',
        },
      },
      boxShadow: {
        'soft': '0 2px 16px -2px rgba(24, 24, 27, 0.05), 0 1px 3px 0 rgba(24, 24, 27, 0.03)',
        'soft-lg': '0 12px 32px -4px rgba(24, 24, 27, 0.08), 0 2px 6px 0 rgba(24, 24, 27, 0.04)',
      },
    },
  },
  plugins: [],
};
