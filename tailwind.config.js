/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        spotify: {
          black: '#121212',
          dark: '#181818',
          light: '#282828',
          lighter: '#404040',
          lightest: '#B3B3B3',
          green: '#1DB954',
          'green-hover': '#1ed760',
        },
      },
    },
  },
  plugins: [],
}