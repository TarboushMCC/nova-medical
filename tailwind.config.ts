import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          navy:      '#0B1D3A',
          'navy-mid':'#122040',
          'navy-light':'#1E3A5F',
          teal:      '#0891B2',
          'teal-light':'#22D3EE',
          gold:      '#C8A96E',
          'gold-light':'#E8C97E',
        },
      },
      fontFamily: {
        heading: ['Figtree', 'sans-serif'],
        body:    ['Noto Sans', 'sans-serif'],
      },
      backgroundImage: {
        'hero-gradient': 'linear-gradient(135deg, #0B1D3A 0%, #122040 40%, #0B2D4A 70%, #0B1D3A 100%)',
        'teal-gradient': 'linear-gradient(135deg, #0891B2, #22D3EE)',
        'gold-gradient': 'linear-gradient(135deg, #C8A96E, #E8C97E)',
        'card-shine':    'linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 60%)',
      },
      boxShadow: {
        'card-sm': '0 2px 8px rgba(0,0,0,0.08)',
        'card-md': '0 8px 24px rgba(0,0,0,0.12)',
        'card-lg': '0 20px 60px rgba(0,0,0,0.16)',
        'teal-glow': '0 0 30px rgba(8,145,178,0.35)',
        'gold-glow': '0 0 30px rgba(200,169,110,0.35)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4,0,0.6,1) infinite',
        'float':      'float 6s ease-in-out infinite',
        'float-delay':'float 6s ease-in-out 3s infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
    },
  },
  plugins: [],
}
export default config
