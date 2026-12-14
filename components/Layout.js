import Head from 'next/head';
import Navbar from './Navbar';
import Footer from './Footer';
import { profile } from '../lib/content';

const title = `${profile.name} | ${profile.role}`;
const description =
    'Applied AI engineer building LLM pipelines, agentic workflows and NLP systems, from prototype to deployed product.';

export default function Layout({ children }) {
    return (
        <>
            <Head>
                <title>{title}</title>
                <meta name="viewport" content="width=device-width, initial-scale=1" />
                <meta name="description" content={description} />
                <meta name="theme-color" content="#0b0d12" />
                <meta property="og:title" content={title} />
                <meta property="og:description" content={description} />
                <meta property="og:type" content="website" />
                <meta property="og:image" content={profile.photo} />
                <meta name="twitter:card" content="summary" />
            </Head>
            <a
                href="#main"
                className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-ink-950"
            >
                Skip to content
            </a>
            <div className="relative flex min-h-screen flex-col">
                <Navbar />
                <main id="main" className="flex-grow">
                    {children}
                </main>
                <Footer />
            </div>
        </>
    );
}
