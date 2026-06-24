/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        bg:          'var(--bg)',
        fg:          'var(--fg)',
        'fg-muted':  'var(--fg-muted)',
        accent:      'var(--accent)',
        border:      'var(--border)',
        'footer-bg': 'var(--footer-bg)',
        'footer-fg': 'var(--footer-fg)',
        'card-bg':   'var(--card-bg)',
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        serif:   ['Playfair Display', 'Georgia', 'serif'],
      },
      transitionTimingFunction: {
        'ease-custom': 'cubic-bezier(0.25, 1, 0.5, 1)',
        'ease-out':    'cubic-bezier(0.16, 1, 0.3, 1)',
      },
      borderColor: {
        DEFAULT: 'var(--border)',
      }
    },
  },
  plugins: [],
};
