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
        neon: {
          cyan:   '#00F2FF',
          purple: '#BF5AF2',
          green:  '#32D74B',
          red:    '#FF3B30',
        },
        dark: {
          bg:      '#0B0E14',
          surface: '#1A1D26',
          card:    '#12151E',
          border:  '#2A2D3A',
          muted:   '#3A3D4A',
        },
        text: {
          primary:   '#F0F4FF',
          secondary: '#8890A4',
          muted:     '#4A4F62',
        },
      },
      fontFamily: {
        sans: ['Inter', 'Roboto', '-apple-system', 'BlinkMacSystemFont', 'sans-serif'],
      },
      borderRadius: {
        '2xl': '16px',
        '3xl': '24px',
        '4xl': '32px',
      },
      boxShadow: {
        'neon-cyan':   '0 0 10px rgba(0, 242, 255, 0.5), 0 0 30px rgba(0, 242, 255, 0.15)',
        'neon-purple': '0 0 10px rgba(191, 90, 242, 0.5), 0 0 30px rgba(191, 90, 242, 0.15)',
        'neon-green':  '0 0 10px rgba(50, 215, 75, 0.5),  0 0 30px rgba(50, 215, 75, 0.15)',
        'neon-red':    '0 0 10px rgba(255, 59, 48, 0.5),  0 0 30px rgba(255, 59, 48, 0.15)',
        'card':        '0 4px 24px rgba(0, 0, 0, 0.4)',
      },
      backgroundImage: {
        'neon-gradient':    'linear-gradient(135deg, #00F2FF 0%, #BF5AF2 100%)',
        'red-gradient':     'linear-gradient(135deg, #FF3B30 0%, #BF5AF2 100%)',
        'green-gradient':   'linear-gradient(135deg, #32D74B 0%, #00F2FF 100%)',
        'surface-gradient': 'linear-gradient(180deg, #1A1D26 0%, #12151E 100%)',
      },
      animation: {
        'glow-pulse': 'glowPulse 2s ease-in-out infinite',
        'slide-up':   'slideUp 0.3s cubic-bezier(0.4,0,0.2,1)',
        'fade-in':    'fadeIn 0.25s ease',
      },
      keyframes: {
        glowPulse: {
          '0%,100%': { boxShadow: '0 0 8px rgba(0,242,255,0.4)' },
          '50%':     { boxShadow: '0 0 20px rgba(0,242,255,0.8), 0 0 40px rgba(0,242,255,0.3)' },
        },
        slideUp: {
          from: { opacity: '0', transform: 'translateY(20px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        fadeIn: {
          from: { opacity: '0' },
          to:   { opacity: '1' },
        },
      },
    },
  },
  plugins: [],
}

export default config
