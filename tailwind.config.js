export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        background: {
          dark: '#031B3D',
          light: '#F4F7FC',
        },
        sidebar: {
          dark: '#072752',
          light: '#FFFFFF',
        },
        card: {
          dark: '#0A2D5F',
          light: '#FFFFFF',
        },
        active: {
          dark: '#103B7A',
          light: '#E5E7EB',
        },
        accent: {
          DEFAULT: '#2F80ED',
          light: '#2563EB',
        },
        text: {
          primary: {
            dark: '#FFFFFF',
            light: '#111827',
          },
          secondary: {
            dark: '#9CB8E8',
            light: '#6B7280',
          },
        },
        border: {
          dark: 'rgba(255,255,255,0.08)',
          light: '#E5E7EB',
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
