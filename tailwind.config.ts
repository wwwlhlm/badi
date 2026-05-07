import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        'agipo': ['var(--font-agipo)', 'monospace'],
        'geist': ['var(--font-geist-sans)', 'sans-serif'],
      },
      colors: {
        badi: {
          bg: '#FFE8C8',
          bgDeep: '#FFB97A',
          text: '#3D2817',
          surface: 'rgba(255,255,255,0.55)',
          border: 'rgba(61,40,23,0.12)',
          nowRed: '#dc2626',
          buttonText: '#FFF1D6',
        },
      },
    },
  },
  plugins: [],
};

export default config;
