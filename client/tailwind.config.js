/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Playfair Display"', 'serif'],
      },
      colors: {
        bgMain: '#FAF8F5',
        cardBg: '#FFFFFF',
        textPrimary: '#1F2937',
        textSecondary: '#6B7280',
        borderColor: '#E5E7EB',
        accentPrimary: {
          50: '#F0F5FA',
          100: '#E1ECF5',
          200: '#C2D9EB',
          500: '#1E3A5F', // Primary Accent (Navy)
          600: '#162C49',
          700: '#0F1E33',
        },
        accentSecondary: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          500: '#0F766E', // Secondary Accent (Teal)
          600: '#0D635C',
          700: '#0B4F4A',
        },
        success: '#15803D',
        warning: '#B45309',
        error: '#B91C1C',
        // Fallback definitions for standard classes so we don't break existing tailwind syntax
        brand: {
          50: '#F0F5FA',
          100: '#E1ECF5',
          200: '#C2D9EB',
          300: '#99BFDD',
          400: '#669CCC',
          500: '#1E3A5F',
          600: '#162C49',
          700: '#0F1E33',
          800: '#0A1422',
          900: '#050A11',
          950: '#020508',
        },
        accent: {
          50: '#F0FDF4',
          100: '#DCFCE7',
          200: '#BBF7D0',
          300: '#86EFAC',
          400: '#4ADE80',
          500: '#0F766E',
          600: '#0D635C',
          700: '#0B4F4A',
          800: '#083B37',
          900: '#052724',
        },
        surface: {
          50: '#FAF8F5',
          100: '#F4F1EC',
          200: '#EAE5DC',
          300: '#D1C9BA',
          800: '#1F2937',
          850: '#1A2330',
          900: '#111827',
          950: '#FAF8F5', // Make surface-950 be #FAF8F5 in light mode
        },
      },
      boxShadow: {
        'card': '0 1px 3px 0 rgba(0, 0, 0, 0.05), 0 1px 2px 0 rgba(0, 0, 0, 0.03)',
        'card-hover': '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
        'premium': '0 10px 30px -10px rgba(30, 58, 95, 0.08), 0 1px 3px rgba(0, 0, 0, 0.02)',
      },
    },
  },
  plugins: [],
};
