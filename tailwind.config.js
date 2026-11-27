/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Sidebar color
        brand: {
          DEFAULT: '#2A7F62', // Your requested sidebar color
          dark: '#1F604A',    // Slightly darker for hover states
        },
        
        // Application Shell
        background: '#F8FAFC', // Very soft off-white for the main background
        surface: '#FFFFFF',    // Pure white for cards/panels
        border: '#E2E8F0',     // Light gray borders
        
        // Text Colors
        text: {
          main: '#0F172A',     // Dark slate for main text (readability)
          muted: '#64748B',    // Slate for secondary text
        },

        // Accent & Status Colors
        accent: {
          DEFAULT: '#10B981',  // Emerald for primary actions
          hover: '#059669',
        },
        status: {
          online: '#10B981',   // Green
          degraded: '#F97316', // Tangerine
          offline: '#EF4444',  // Red
          maintenance: '#8B5CF6', // Purple
          unknown: '#94A3B8',  // Gray
        }
      },
      fontFamily: {
        sans: ['Roboto', 'system-ui', 'sans-serif'],
        heading: ['Poppins', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}