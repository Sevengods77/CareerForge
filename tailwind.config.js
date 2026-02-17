/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                navy: {
                    900: '#0F172A', // Base background
                    800: '#1E293B', // Sidebar/Card bg
                    700: '#334155', // Borders/Accents
                },
                violet: {
                    500: '#8B5CF6',
                    600: '#7C3AED', // Primary Accent
                    700: '#6D28D9',
                },
                emerald: {
                    400: '#34D399',
                    500: '#10B981', // Success/Secondary
                    600: '#059669',
                },
                slate: {
                    50: '#F8FAFC', // Light background
                    100: '#F1F5F9',
                    200: '#E2E8F0',
                    300: '#CBD5E1',
                    400: '#94A3B8', // Muted text
                    500: '#64748B',
                    600: '#475569',
                    700: '#334155',
                    800: '#1E293B', // Dark text
                    900: '#0F172A',
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
            }
        },
    },
    plugins: [],
}
