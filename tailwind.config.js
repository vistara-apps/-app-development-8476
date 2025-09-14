/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "hsl(220 81% 50%)",
        accent: "hsl(140 60% 45%)",
        bg: "hsl(220 20% 98%)",
        surface: "hsl(220 20% 92%)",
        border: "hsl(220 20% 85%)",
        'text-primary': "hsl(220 15% 15%)",
        'text-secondary': "hsl(220 15% 40%)",
      },
      borderRadius: {
        'sm': '6px',
        'md': '10px',
        'lg': '16px',
        'xl': '24px',
      },
      spacing: {
        'sm': '8px',
        'md': '12px',
        'lg': '20px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 16px hsla(0, 0%, 0%, 0.08)',
        'modal': '0 12px 40px hsla(0, 0%, 0%, 0.16)',
      },
      animation: {
        'pulse-slow': 'pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}