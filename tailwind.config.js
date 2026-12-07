/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-mono)', 'monospace'],
      },
      colors: {
        kes: {
          black: '#0A1010',
          blue: '#0B1335',
          purple: '#483189',
          gold: '#FDB714',
          white: '#FAFBFB',
          graphite: '#44444C',
          regal: '#2B4257',
          sky: '#87A9C3',
        },
      },
    },
  },
  plugins: [],
};
