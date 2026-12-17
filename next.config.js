/** @type {import('next').NextConfig} */
const nextConfig = {
    reactStrictMode: true,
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
