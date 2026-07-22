import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FBFBF8',
        ink: '#1A1D29',
        muted: '#6B7080',
        line: '#E4E4DC',
        peri: { DEFAULT: '#5D61D6', soft: '#EEEEFC', deep: '#3F42A8' },
        ok: { DEFAULT: '#2E7D57', soft: '#E7F4ED' },
        bad: { DEFAULT: '#C04545', soft: '#FBEAEA' },
        warn: '#B8860B',
      },
      fontFamily: {
        sans: ['ui-sans-serif', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
      },
      boxShadow: { card: '0 1px 2px rgba(26,29,41,.06), 0 4px 16px rgba(26,29,41,.05)' },
    },
  },
  plugins: [],
};
export default config;
