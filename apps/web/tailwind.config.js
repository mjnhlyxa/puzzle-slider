/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,ts,jsx,tsx,mdx}'],
  theme: {
    extend: {
      colors: {
        'bg-page': '#0f1117',
        'bg-surface': '#1a1d27',
        'bg-elevated': '#242838',
        'board-bg': '#1e2230',
        'tile-bg': '#3b82f6',
        'tile-hover': '#2563eb',
        'tile-empty-border': '#374151',
        'primary': '#3b82f6',
        'primary-hover': '#2563eb',
        'secondary': '#374151',
        'secondary-hover': '#4b5563',
        'success': '#10b981',
        'error': '#ef4444',
        'warning': '#f59e0b',
        'text-primary': '#f9fafb',
        'text-secondary': '#9ca3af',
        'text-tertiary': '#6b7280',
      },
      fontFamily: {
        heading: ['Outfit', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      borderRadius: {
        sm: '4px',
        md: '8px',
        lg: '12px',
        full: '9999px',
      },
    },
  },
  plugins: [],
};
