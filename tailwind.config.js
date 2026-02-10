import daisyui from 'daisyui';
import tailwindcssTypography from '@tailwindcss/typography';

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{html,js,ts,jsx,tsx}'],
  theme: {
    extend: {},
  },
  plugins: [tailwindcssTypography, daisyui],
  daisyui: {
    themes: ['winter', 'dracula'],
  },
};
