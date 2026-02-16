/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                'kodnest-bg': '#F7F6F3',
                'kodnest-text': '#111111',
                'kodnest-accent': '#8B0000',
                'kodnest-success': '#4ade80', // muted green
                'kodnest-warning': '#fbbf24', // muted amber
            },
            fontFamily: {
                serif: ['"Playfair Display"', 'serif'], // Example serif font
                sans: ['Inter', 'sans-serif'], // Example sans-serif font
            },
        },
    },
    plugins: [],
}
