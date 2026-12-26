/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
    poweredByHeader: false,
    // English, Spanish and Japanese. English stays at /, the others at /es and /ja.
    // Language detection happens in the browser (pages/_app.js), so the site sets no cookies.
    i18n: {
        locales: ['en', 'es', 'ja'],
        defaultLocale: 'en',
        localeDetection: false,
    },
    // Basic security headers on every page
    async headers() {
        return [
            {
                source: '/:path*',
                headers: [
                    { key: 'X-Content-Type-Options', value: 'nosniff' },
                    { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
                    { key: 'X-Frame-Options', value: 'DENY' },
                    { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
                    { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()' },
                ],
            },
        ];
    },
    images: {
        unoptimized: true,
    },
    // The site is now a single page. Old sub-page URLs jump to their section.
    async redirects() {
        return [
            { source: '/about', destination: '/#experience', permanent: true },
            { source: '/skills', destination: '/#expertise', permanent: true },
            { source: '/projects', destination: '/#projects', permanent: true },
            { source: '/experience', destination: '/#experience', permanent: true },
            { source: '/contact', destination: '/#contact', permanent: true },
        ];
    },
};

module.exports = nextConfig;
