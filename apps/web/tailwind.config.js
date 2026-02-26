/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        '../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0f172a', // deep indigo/ocean
                    light: '#1e293b',
                    dark: '#020617',
                },
                secondary: {
                    DEFAULT: '#10b981', // emerald green
                    light: '#34d399',
                    dark: '#059669',
                },
                accent: {
                    blue: '#38bdf8',
                    green: '#2dd4bf',
                }
            },
            backgroundImage: {
                'glass-gradient': 'linear-gradient(to bottom right, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05))',
                'premium-gradient': 'linear-gradient(135deg, #0f172a 0%, #1e293b 100%)',
            },
            backdropBlur: {
                xs: '2px',
            }
        },
    },
    plugins: [],
}
