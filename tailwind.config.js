export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx,vue}'],
  darkMode: ['selector', '[data-mode="dark"]'],
  theme: {
    extend: {
      container: {
        center: true,
        padding: '1rem',
      },
      scrollBehavior: {
        smooth: 'smooth',
      },
      colors: {
        'main-text': 'var(--main-text)',
        'second-text': 'var(--second-text)',
        'main-bg': 'var(--main-bg)',
        'blur-bg': 'var(--blur-bg)',
        'second-bg': 'var(--second-bg)',
        light: '#F1F2F4',
        dark: '#2E3035',
      },
    },
  },
  plugins: [],
}
