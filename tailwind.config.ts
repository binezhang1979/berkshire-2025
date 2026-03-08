import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        berk: {
          navy:    '#0f1a2e',
          blue:    '#1a3a5c',
          accent:  '#c9973a',
          gold:    '#e8b84b',
          light:   '#f4f6f9',
          muted:   '#8a97a8',
          border:  '#e2e8f0',
          red:     '#d94f4f',
          green:   '#2e8b57',
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        serif: ['Georgia', 'serif'],
      },
    },
  },
  plugins: [],
}

export default config
