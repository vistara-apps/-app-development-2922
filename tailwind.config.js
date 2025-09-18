/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: 'hsl(210, 40%, 97%)',
        accent: 'hsl(30, 95%, 60%)',
        primary: 'hsl(210, 85%, 55%)',
        surface: 'hsl(0, 0%, 100%)',
        textPrimary: 'hsl(210, 15%, 25%)',
        textSecondary: 'hsl(210, 15%, 45%)',
        dark: {
          bg: 'hsl(222, 84%, 5%)',
          surface: 'hsl(223, 50%, 8%)',
          card: 'hsl(222, 60%, 12%)',
          border: 'hsl(223, 30%, 18%)',
          text: 'hsl(210, 40%, 95%)',
          textSecondary: 'hsl(210, 15%, 70%)',
        }
      },
      borderRadius: {
        lg: '18px',
        md: '12px',
        sm: '6px',
      },
      spacing: {
        xl: '32px',
        lg: '24px',
        md: '16px',
        sm: '8px',
      },
      boxShadow: {
        card: '0 4px 12px hsla(0, 0%, 0%, 0.08)',
        'dark-card': '0 4px 20px hsla(0, 0%, 0%, 0.3)',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        'slide-up': 'slideUp 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
    },
  },
  plugins: [],
  darkMode: 'class',
}