/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.html',
    './src/**/*.js',
    './dist/**/*.html',
  ],
  theme: {
    extend: {
      colors: {
        amber: {
          main:   '#C68B37',
          gold:   '#E8A02E',
          dark:   '#7A4E1D',
          light:  '#F5D98A',
        },
        cream:  '#F8F1E4',
        moss:   '#6B7A4E',
        wood:   '#4A3B2A',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        sans:  ['"Inter"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero':   ['clamp(2.5rem, 6vw, 5rem)', { lineHeight: '1.1' }],
        'title':  ['clamp(1.75rem, 3vw, 2.5rem)', { lineHeight: '1.2' }],
        'body-lg': ['1.125rem', { lineHeight: '1.75' }],
      },
    },
  },
  plugins: [],
}
