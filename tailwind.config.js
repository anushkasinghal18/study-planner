/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                // Light Mode (Pastel)
                pastel: {
                    bg: '#FFF5F5', // Soft Cream/Pink
                    card: '#FFFFFF',
                    primary: '#D8B4FE', // Pastel Purple
                    secondary: '#BAE6FD', // Pastel Blue
                    text: '#4B5563', // Gray-600
                },
                // Dark Mode (Black/Neon)
                neon: {
                    bg: '#09090b', // Rich Black
                    card: 'rgba(255, 255, 255, 0.05)',
                    primary: '#8B5CF6', // Neon Purple
                    secondary: '#22D3EE', // Cyan
                    text: '#E5E7EB', // Gray-200
                },
                // Shared/Specific
                primary: '#8B5CF6', // Default to neon purple for now, can be overridden
                secondary: '#22D3EE',
                accent: '#FF6B6B',
                success: '#34D399',
                warning: '#FBBF24',
                // Subject Colors
                subject: {
                    os: '#F472B6', // Pink
                    dbms: '#60A5FA', // Blue
                    dsa: '#34D399', // Green
                }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                heading: ['Sora', 'sans-serif'],
            },
            boxShadow: {
                'soft': '0 8px 30px rgba(0, 0, 0, 0.04)',
                'neon': '0 0 20px rgba(139, 92, 246, 0.5)',
                'glass': '0 8px 32px 0 rgba(31, 38, 135, 0.37)',
            },
            borderRadius: {
                'xl': '20px',
                '2xl': '24px',
                '3xl': '32px',
            },
        },
    },
    plugins: [],
    darkMode: 'class',
}
