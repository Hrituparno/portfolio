/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx}",
        "./components/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            // "Annotated paper": cool paper, navy ink, cobalt for actions, highlighter yellow for emphasis.
            colors: {
                paper: '#EEF0F3',
                sheet: '#F7F8FA',
                ink: '#161B33',
                muted: '#555C74',
                rule: '#D3D8E2',
                cobalt: { DEFAULT: '#2F45FF', dark: '#1F31D6' },
                marker: '#FFE14D',
            },
            fontFamily: {
                display: ['"Bricolage Grotesque Variable"', 'system-ui', 'sans-serif'],
                serif: ['"Source Serif 4 Variable"', 'Georgia', 'serif'],
            },
            maxWidth: {
                page: '76rem',
                prose: '38rem',
            },
        },
    },
    plugins: [],
}
