/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: '#6C63FF',
                secondary: '#3DDC97',
                accent: '#FF6B6B',
                background: '#F8F9FC',
                textDark: '#1A1A1A',
                textLight: '#6B7280',
                card: '#FFFFFF',
                border: '#E5E7EB',
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Poppins', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 8px 20px rgba(0, 0, 0, 0.05)',
            },
            borderRadius: {
                'xl': '16px',
                'lg': '12px',
            },
        },
    },
    plugins: [],
}
