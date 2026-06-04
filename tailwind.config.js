/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        'on-surface': 'var(--on-surface)',
        'on-surface-variant': 'var(--on-surface-variant)',
        primary: 'var(--primary)',
        'on-primary': 'var(--on-primary)',
        surface: 'var(--surface)',
        'surface-container': 'var(--surface-container)',
        'surface-container-low': 'var(--surface-container-low)',
        outline: 'var(--outline)',
        tertiary: 'var(--tertiary)',
        'on-tertiary': 'var(--on-tertiary)',
        secondary: 'var(--secondary)',
        'secondary-container': 'var(--secondary-container)',
      },
      borderRadius: {
        DEFAULT: "0px", // Strict sharp corners as requested by brand guide
        lg: "0px",
        xl: "0px",
        full: "9999px",
      },
      spacing: {
        gutter: "24px",
        "margin-mobile": "20px",
        unit: "8px",
        "container-max": "1440px",
        "margin-desktop": "64px",
        "section-gap": "120px"
      },
      fontFamily: {
        headline: ["Playfair Display", "serif"],
        body: ["Inter", "sans-serif"],
        display: ["Anton SC", "serif"],
      }
    },
  },
  plugins: [],
}
