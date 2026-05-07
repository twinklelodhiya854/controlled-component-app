export default {
  content: ['./index.html', './src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      boxShadow: {
        soft: '0 20px 60px rgba(15, 23, 42, 0.08)',
      },
      colors: {
        surface: '#f8fafc',
        panel: '#ffffff',
        brand: '#6366f1',
        brandSoft: '#eef2ff',
      },
    },
  },
  plugins: [],
}
