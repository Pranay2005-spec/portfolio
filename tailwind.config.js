/** @type {import('tailwindcss').Config} */
module.exports= {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Neue Montreal"', '"Helvetica Neue"', 'Arial', 'sans-serif'],
        body: ['"Inter"', 'sans-serif'],
        japanese: ['"Noto Sans JP"', 'sans-serif'],
      },
      colors: {
        dark: '#0a0a0a',
        light: '#f5f5f5',
        accent: '#ff4d4d',
        muted: '#666666',
      },
      animation: {
        'slide-up': 'slideUp 0.8s ease forwards',
        'slide-in': 'slideIn 1s ease forwards',
        'fade-in': 'fadeIn 1s ease forwards',
        'marquee': 'marquee 20s linear infinite',
        'spin-slow': 'spin 10s linear infinite',
      },
      keyframes: {
        slideUp: {
          '0%': { transform: 'translateY(100%)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        slideIn: {
          '0%': { transform: 'translateX(-100%)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
      },
    },
  },
  plugins: [],
}