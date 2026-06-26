/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    fontFamily: {
      primary: ['reckless-neue', 'sans-serif'],
      primaryBold: ['reckless-neue-bold', 'sans-serif'],
    },
    extend: {
      colors: {
        blue: {
          dark: '#283651',
          light: '#D5DEEF',
          white: '#F0F3FA',
          hover: '#5C7999',
        },
        gray: {
          DEFAULT: '#E1E7F0',
        },
      },
      screens: {
        xs: '380px',
      },
    },
  },
  plugins: [],
};
