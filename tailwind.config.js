/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  // Keep the portfolio's existing global styles intact while using Tailwind utilities.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        foreground: 'hsl(var(--foreground) / <alpha-value>)',
        secondary: 'hsl(var(--secondary) / <alpha-value>)',
        'muted-foreground': 'hsl(var(--muted-foreground) / <alpha-value>)',
      },
    },
  },
  plugins: [],
};
