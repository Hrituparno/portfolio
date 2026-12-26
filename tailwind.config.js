/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ['./pages/**/*.{js,jsx}', './components/**/*.{js,jsx}'],
    theme: {
        extend: {
            colors: {
                canvas: '#0B0F19',    // page background (not 'base': that clashes with text-base)
                surface: '#131A2B',   // cards
                raised: '#1A2338',    // elements inside cards
                line: 'rgba(255, 255, 255, 0.08)',
                muted: '#94A3B8',
                brand: { DEFAULT: '#3B82F6', indigo: '#6366F1', soft: '#93C5FD' },
            },
            fontFamily: {
                // Japanese falls back to the system's Japanese fonts (no extra download)
                sans: ['"Plus Jakarta Sans Variable"', '"Hiragino Sans"', '"Hiragino Kaku Gothic ProN"', '"Noto Sans JP"', '"Yu Gothic"', 'Meiryo', 'system-ui', 'sans-serif'],
                mono: ['"JetBrains Mono Variable"', 'ui-monospace', 'monospace'],
            },
            maxWidth: { page: '76rem' },
        },
    },
    plugins: [],
};
