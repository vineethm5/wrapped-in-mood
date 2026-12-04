/** @type {import('tailwindcss').Config} */
// Avocado palette: dark skin, buttery flesh, warm pit.
// Colours that change in dark mode are CSS variables (see src/index.css).
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        ink: 'var(--ink)',
        mute: 'var(--mute)',
        skin: 'var(--skin)',
        skin2: 'var(--skin2)',
        flesh: 'var(--flesh)',
        butter: 'var(--butter)',
        card: 'var(--card)',
        pit: 'var(--pit)',
        line: 'var(--line)',
        on: '#F2F5DE',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Manrope', 'system-ui', 'sans-serif'],
      },
      maxWidth: { site: '1240px' },
    },
  },
  plugins: [],
};
