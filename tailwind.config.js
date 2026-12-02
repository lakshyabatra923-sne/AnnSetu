/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        annsetu: {
          primary: '#166534',
          emerald: '#10B981',
          forest: '#052E16',
          light: '#DCFCE7',
          gold: '#EAB308',
          cream: '#F8FAF5',
          white: '#FFFFFF',
          text: '#1F2937',
          muted: '#6B7280',
          tint: '#ECFDF5',
          border: '#E5E7EB',
        },
      },
      fontFamily: {
        heading: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(5, 46, 22, 0.06), 0 2px 8px -2px rgba(5, 46, 22, 0.04)',
        card: '0 10px 30px -5px rgba(5, 46, 22, 0.08)',
        emeraldGlow: '0 0 0 3px rgba(16, 185, 129, 0.16)',
      },
    },
  },
  plugins: [],
};
