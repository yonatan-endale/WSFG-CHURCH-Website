import plugin from 'tailwindcss/plugin';

const config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        'primary-foreground': 'var(--color-primary-foreground)',
      },
    },
  },
  plugins: [
    plugin(function ({ addVariant }) {
      addVariant('dark', '.dark &');
    }),
  ],
};

export default config;
