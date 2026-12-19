import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import { profile } from '../lib/content';

const title = `${profile.name} | ${profile.role}`;
const description =
    'AI engineer and Python backend developer building LLM applications, NLP pipelines, recommender systems and REST APIs, shipped end to end with tests and CI/CD.';

export default function Layout({ children }) {
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content={description} />
                <meta name="theme-color" content="#0B0F19" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={profile.photo} />
                <meta name="twitter:card" content="summary" />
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
