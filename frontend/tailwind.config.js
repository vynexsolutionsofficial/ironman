/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: "#c5a059",
                "primary-dark": "#8e6d3d",
                dark: "#0a0a0a",
                "dark-accent": "#151515",
                brand: "#c5a059",
            },
            fontFamily: {
                outfit: ['Outfit', 'sans-serif'],
            },
            letterSpacing: {
                ultra: '0.2em',
            }
        },
    },
    plugins: [],
}
