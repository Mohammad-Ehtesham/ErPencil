/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: 'var(--color-primary)',
        secondary: 'var(--color-secondary)',
        accent: 'var(--color-accent)',
        background: 'var(--color-background)',
        cta: 'var(--color-cta)', // Add this line
        'text-dark': 'var(--color-text-dark)',
        'text-light': 'var(--color-text-light)',
        'border-light': 'var(--color-border-light)',
        'border-medium': 'var(--color-border-medium)',
        'border-dark': 'var(--color-border-dark)',
      },
      backgroundColor: {
        'light-bg': 'var(--color-bg-light)',
        'bg-accent': 'var(--color-bg-accent)',
        'bg-dark': 'var(--color-bg-dark)',
      },
      borderColor: {
        'border-light': 'var(--color-border-light)',
        'border-medium': 'var(--color-border-medium)',
        'border-dark': 'var(--color-border-dark)',
      },
      keyframes: {
        "blur-out-scale-down": {
          "0%": { filter: "blur(0px)", transform: "scale(1)", opacity: "1" },
          "100%": {
            filter: "blur(16px)",
            transform: "scale(0.8)",
            opacity: "0.5",
          },
        },
        "highlight-in-scale-up": {
          "0%": {
            filter: "blur(16px)",
            transform: "scale(0.8)",
            opacity: "0.5",
          },
          "100%": { filter: "blur(0px)", transform: "scale(1)", opacity: "1" },
        },
        textGradient: {
          "0%, 100%": {
            "background-size": "200% 200%",
            "background-position": "left center",
          },
          "50%": {
            "background-size": "200% 200%",
            "background-position": "right center",
          },
        },
        slideIn: {
          "0%": { transform: "translateY(100%)", opacity: "0" },
          "100%": { transform: "translateY(0)", opacity: "1" },
        },
      },
      animation: {
        "slide-text-horizontal": "slide-horizontal 7s linear infinite",
        "blur-out-scale-down": "blur-out-scale-down 0.7s ease-out forwards",
        "highlight-in-scale-up": "highlight-in-scale-up 0.7s ease-out forwards",
        gradientText: "textGradient 10s ease infinite",
        textSlideIn: "slideIn 1.5s ease-out forwards",
      },
    },
  },
  plugins: [],
  darkMode: 'class',
};
