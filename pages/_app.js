import '@fontsource-variable/plus-jakarta-sans';
import '@fontsource-variable/jetbrains-mono';
import '../styles/globals.css';
import Head from 'next/head';
import { ContentProvider } from '../lib/i18n';

function MyApp({ Component, pageProps }) {
    return (
        <>
            <Head>
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            </Head>
            <ContentProvider value={pageProps.content}>
                <Component {...pageProps} />
            </ContentProvider>
        </>
    );
}

export default MyApp;
