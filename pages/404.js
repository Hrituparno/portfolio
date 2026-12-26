import Head from 'next/head';
import { ArrowLeft } from 'lucide-react';
import { profile } from '../lib/content';
import { Monogram } from '../components/ui';

export default function NotFound() {
    return (
        <>
            <Head>
                <title>Page not found | {profile.name}</title>
                <meta name="robots" content="noindex" />
            </Head>
            <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
                <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative text-center">
                    <Monogram text={profile.monogram} size="h-12 w-12 text-base" />
                    <p className="mt-8 font-mono text-sm text-brand-soft">404</p>
                    <h1 className="mt-3 text-3xl sm:text-4xl">This page doesn’t exist</h1>
                    <p className="mx-auto mt-4 max-w-md text-muted">
                        The link may be old. Everything is on one page now: projects, experience and contact details.
                    </p>
                    <a href="/" className="btn-primary mt-8">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Go to the portfolio
                    </a>
                </div>
            </main>
        </>
    );
}
