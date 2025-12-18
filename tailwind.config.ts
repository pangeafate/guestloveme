import type { Config } from 'tailwindcss'

const config: Config = {
  darkMode: ['class'],
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        main: 'var(--main)',
        'main-foreground': 'var(--main-foreground)',
        'secondary-background': 'var(--secondary-background)',
        border: 'var(--border)',
        'accent-yellow': '#FFEB00',
        'accent-pink': '#FF6EC7',
        'accent-blue': '#00B8FF',
        'accent-lime': '#CCFF00',
      },
      fontFamily: {
        heading: ['Space Grotesk', 'sans-serif'],
        base: ['Inter', 'sans-serif'],
      },
      borderRadius: {
        base: '0.375rem', // 6px
      },
      boxShadow: {
        shadow: '8px 8px 0px 0px rgba(0, 0, 0, 1)',
        'shadow-sm': '4px 4px 0px 0px rgba(0, 0, 0, 1)',
        nav: '0px 4px 0px 0px rgba(0, 0, 0, 1)',
      },
      borderWidth: {
        '3': '3px',
        '4': '4px',
      },
      animation: {
        'marquee-left': 'marqueeLeft 30s linear infinite',
        'marquee-up': 'marqueeUp 30s linear infinite',
      },
      keyframes: {
        marqueeLeft: {
          '0%': { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        marqueeUp: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-50%)' },
        },
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}

export default config
