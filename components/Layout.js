import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import { profile } from '../lib/content';

const title = `${profile.name} | ${profile.role}`;
const description =
    'AI engineer and Python backend developer building LLM applications, NLP pipelines, recommender systems and REST APIs, shipped end to end with tests and CI/CD.';
const url = `${profile.siteUrl}/`;
const image = `${profile.siteUrl}${profile.ogImage}`;

// Structured data so search engines understand who this page is about
const person = {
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
};

export default function Layout({ children }) {
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content={description} />
                <meta name="author" content={profile.name} />
                <meta name="theme-color" content="#0B0F19" />
                <link rel="canonical" href={url} />

                <meta property="og:type" content="profile" />
                <meta property="og:url" content={url} />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:image" content={image} />
                <meta property="og:image:width" content="1200" />
                <meta property="og:image:height" content="630" />
                <meta property="og:image:alt" content={`${profile.name}, ${profile.role}`} />
                <meta property="og:site_name" content={profile.name} />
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
                Skip to content
            </a>
            <Navbar />
            <main id="main">{children}</main>
            <Footer />
        </>
    );
}
