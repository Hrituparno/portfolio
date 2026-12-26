import Head from 'next/head';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useContent } from '../lib/i18n';
import { Monogram } from '../components/ui';

export default function NotFound() {
    const { profile, ui } = useContent();
    const t = ui.notFound;
    return (
        <>
            <Head>
                <title>{`${t.pageTitle} | ${profile.name}`}</title>
                <meta name="robots" content="noindex" />
            </Head>
            <main className="relative flex min-h-screen items-center justify-center overflow-hidden px-5">
                <div className="hero-glow pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative text-center">
                    <Monogram text={profile.monogram} size="h-12 w-12 text-base" />
                    <p className="mt-8 font-mono text-sm text-brand-soft">404</p>
                    <h1 className="mt-3 text-3xl sm:text-4xl">{t.title}</h1>
                    <p className="mx-auto mt-4 max-w-md text-muted">
                        {t.text}
                    </p>
                    <Link href="/" className="btn-primary mt-8">
                        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t.cta}
                    </Link>
                </div>
            </main>
        </>
    );
}

// Only this page's language is sent to the browser
export { contentProps as getStaticProps } from '../lib/content-server';
