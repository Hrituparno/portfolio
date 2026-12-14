/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                ink: {
                    950: '#0b0d12',
                    900: '#11141b',
                    800: '#181c25',
                    700: '#232835',
                },
                accent: {
                    DEFAULT: '#2dd4bf',
                    soft: '#5eead4',
                    deep: '#14b8a6',
                },
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', '-apple-system', 'Segoe UI', 'sans-serif'],
                display: ['"Space Grotesk"', 'Inter', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono"', 'ui-monospace', 'monospace'],
            },
            maxWidth: {
                content: '72rem',
            },
        },
    },
    plugins: [],
}
