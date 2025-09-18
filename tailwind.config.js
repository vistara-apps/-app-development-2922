/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: 'hsl(210, 85%, 55%)',
        accent: 'hsl(30, 95%, 60%)',
        background: 'hsl(210, 40%, 97%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(210, 15%, 25%)',
        textSecondary: 'hsl(210, 15%, 45%)',
        dark: {
          bg: 'hsl(220, 27%, 10%)',
          surface: 'hsl(220, 27%, 15%)',
          border: 'hsl(220, 27%, 20%)',
          text: 'hsl(0, 0%, 90%)',
          textSecondary: 'hsl(0, 0%, 70%)',
        }
      },
      borderRadius: {
        'lg': '18px',
        'md': '12px',
        'sm': '6px',
      },
      spacing: {
        'sm': '8px',
        'md': '16px',
        'lg': '24px',
        'xl': '32px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(0, 0%, 0%, 0.08)',
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}