import { createContext, useContext } from 'react';
import { useRouter } from 'next/router';

// Languages offered in the switcher. `code` must match next.config.js i18n.locales.
export const languages = [
    { code: 'en', label: 'English', short: 'EN', ogLocale: 'en_GB' },
    { code: 'es', label: 'Español', short: 'ES', ogLocale: 'es_ES' },
    { code: 'ja', label: '日本語', short: 'JA', ogLocale: 'ja_JP' },
];

// Each page receives its language's content from getStaticProps (lib/content-server.js)
// and _app puts it here, so components read it without importing every language.
const ContentContext = createContext(null);
export const ContentProvider = ContentContext.Provider;

// Use inside components: const { hero, ui } = useContent();
export function useContent() {
    const content = useContext(ContentContext);
    if (!content) throw new Error('useContent() needs a page that exports getStaticProps = contentProps');
    return content;
}

// Same key as the boot script in pages/_document.js
const STORAGE_KEY = 'preferred-language';

export function rememberLanguage(code) {
    try {
        window.localStorage.setItem(STORAGE_KEY, code);
    } catch {}
}

// Links to home-page sections (#projects…). On other pages they point back to
// the home page in the same language; #contact stays local (the footer is on every page).
export function useSectionHref() {
    const { locale = 'en', pathname } = useRouter();
    if (pathname === '/') return (hash) => hash;
    const home = locale === 'en' ? '/' : `/${locale}`;
    return (hash) => (hash === '#contact' ? hash : hash === '#top' ? home : `${home}${hash}`);
}

export function useLocale() {
    const { locale = 'en' } = useRouter();
    return locale;
}
