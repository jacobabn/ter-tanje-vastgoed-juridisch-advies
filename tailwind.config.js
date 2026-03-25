/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./app/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#6666cc',
        secondary: '#3939ac',
        accent: '#222233',
        background: '#f3f3f3',
        text: '#444455',
        'on-primary': '#ffffff',
        'on-secondary': '#ffffff',
      },
      fontFamily: {
        heading: ['DM Sans', 'serif'],
        body: ['Merriweather', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
