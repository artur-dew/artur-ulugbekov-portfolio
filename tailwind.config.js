/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#090a13',
        panel: '#11121f',
        fog: '#e9eaf5',
        mute: '#9a9db8',
        violet: '#8b6cff',
        cyan: '#22d3ee',
        rose: '#ff5c9d',
      },
      fontFamily: {
        display: ['"Bricolage Grotesque"', 'system-ui', 'sans-serif'],
        body: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
