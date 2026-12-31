/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    fontFamily: {
      sans: ['"IBM Plex Sans"', 'system-ui', '-apple-system', 'sans-serif'],
      mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
    },
    extend: {
      colors: {
        canvas: '#0a0a0b',
        surface: '#111113',
        raised: '#18181b',
        line: 'rgba(244, 244, 245, 0.10)',
        'line-strong': 'rgba(244, 244, 245, 0.22)',
        ink: '#f4f4f5',
        'ink-secondary': '#a1a1aa',
        'ink-muted': '#85858e',
        accent: '#34d399',
        amber: '#d4a259',
      },
      borderRadius: {
        none: '0px',
        control: '2px',
      },
      transitionTimingFunction: {
        calm: 'cubic-bezier(0.22, 1, 0.36, 1)',
      },
    },
  },
  plugins: [],
};
