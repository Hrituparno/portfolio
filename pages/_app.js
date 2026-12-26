import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import '../styles/globals.css';
import Head from 'next/head';
import { useEffect } from 'react';
import { useRouter } from 'next/router';
import { preferredLanguage } from '../lib/i18n';

function MyApp({ Component, pageProps }) {
    const router = useRouter();

    // On the first page a visitor opens, switch to their saved or browser language.
    // Only runs from the English home page, so shared /es or /ja links are always respected.
    useEffect(() => {
        if (router.locale !== 'en' || router.pathname !== '/') return;
        const code = preferredLanguage();
        if (code && code !== 'en') router.replace(router.asPath, router.asPath, { locale: code, scroll: false });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <>
            <Head>
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            </Head>
            <Component {...pageProps} />
        </>
    );
}

export default MyApp;
