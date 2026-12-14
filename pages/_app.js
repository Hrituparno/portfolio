import '../styles/globals.css';
import Head from 'next/head';
import { MotionConfig } from 'framer-motion';

function MyApp({ Component, pageProps }) {
    return (
        <>
            <Head>
                <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
            </Head>
            <MotionConfig reducedMotion="user">
                <Component {...pageProps} />
            </MotionConfig>
        </>
    );
}

export default MyApp;
