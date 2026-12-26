import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import { languages, useContent, useLocale } from '../lib/i18n';

const pageUrl = (siteUrl, code, path = '') =>
    code === 'en' ? `${siteUrl}${path || '/'}` : `${siteUrl}/${code}${path}`;

// Structured data so search engines understand who this page is about
const buildPerson = ({ profile, url, image }) => ({
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url,
    image,
    email: `mailto:${profile.email}`,
    address: { '@type': 'PostalAddress', addressLocality: 'Pune', addressCountry: 'IN' },
    sameAs: [profile.github, profile.linkedin],
    knowsAbout: ['Machine Learning', 'Large Language Models', 'Recommender Systems', 'Python', 'FastAPI', 'Django', 'REST APIs'],
});

export default function Layout({ children, title: pageTitle, description: pageDescription, path = '' }) {
    const { profile, ui } = useContent();
    const locale = useLocale();
    const title = pageTitle ? `${pageTitle} | ${profile.name}` : `${profile.name} | ${profile.role}`;
    const description = pageDescription || ui.metaDescription;
    const url = pageUrl(profile.siteUrl, locale, path);
    const image = `${profile.siteUrl}${profile.ogImage}`;
    const person = buildPerson({ profile, url, image });
    const ogLocale = (languages.find((l) => l.code === locale) || languages[0]).ogLocale;

    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content={description} />
                <meta name="author" content={profile.name} />
                <meta name="theme-color" content="#0B0F19" />
                <link rel="canonical" href={url} />
                {/* Tell search engines about the other language versions */}
                {languages.map((l) => (
                    <link key={`hreflang-${l.code}`} rel="alternate" hrefLang={l.code} href={pageUrl(profile.siteUrl, l.code, path)} />
                ))}
                <link rel="alternate" hrefLang="x-default" href={pageUrl(profile.siteUrl, 'en', path)} />

                <meta property="og:type" content={path ? 'article' : 'profile'} />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:image" content={image} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content={`${profile.name}, ${profile.role}`} />
                <meta property="og:site_name" content={profile.name} />
                <meta property="og:locale" content={ogLocale} />
                {languages
                    .filter((l) => l.code !== locale)
                    .map((l) => (
                        <meta key={`og-locale-${l.code}`} property="og:locale:alternate" content={l.ogLocale} />
                    ))}
                <meta property="profile:first_name" content="Hrituparno" />
                <meta property="profile:last_name" content="Chakraborty" />

                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={title} />
                <meta name="twitter:description" content={description} />
                <meta name="twitter:image" content={image} />

                <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
            </Head>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-brand focus:px-4 focus:py-2 focus:text-white"
            >
                {ui.skipToContent}
            </a>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
        </>
    );
}
