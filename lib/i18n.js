import { useRouter } from 'next/router';
import * as en from './content';
import es from './content.es';
import ja from './content.ja';

// Languages offered in the switcher. `code` must match next.config.js i18n.locales.
export const languages = [
    { code: 'en', label: 'English', short: 'EN', ogLocale: 'en_GB' },
    { code: 'es', label: 'Español', short: 'ES', ogLocale: 'es_ES' },
    { code: 'ja', label: '日本語', short: 'JA', ogLocale: 'ja_JP' },
];

// Translation files only contain the text that changes. Everything else
// (links, numbers, tech names) comes from the English content.
// Arrays merge item by item, so keep translated items in the same order as content.js.
function merge(base, over) {
    if (over === undefined || over === null) return base;
    if (Array.isArray(base) && Array.isArray(over)) {
        return base.map((item, i) => merge(item, over[i]));
    }
    if (base && typeof base === 'object' && typeof over === 'object' && !Array.isArray(over)) {
        const out = { ...base };
        for (const key of Object.keys(over)) out[key] = merge(base[key], over[key]);
        return out;
    }
    return over;
}

const english = { ...en };
const byLocale = {
    en: english,
    es: merge(english, es),
    ja: merge(english, ja),
};

export function getContent(locale) {
    return byLocale[locale] || english;
}

// Use inside components: const { hero, ui } = useContent();
export function useContent() {
    const { locale } = useRouter();
    return getContent(locale);
}

const STORAGE_KEY = 'preferred-language';

export function rememberLanguage(code) {
    try {
        window.localStorage.setItem(STORAGE_KEY, code);
    } catch {}
}

// The language a visitor should see on arrival: their saved choice, otherwise
// the first of their browser languages that we offer, otherwise null.
export function preferredLanguage() {
    try {
        const saved = window.localStorage.getItem(STORAGE_KEY);
        if (saved && languages.some((l) => l.code === saved)) return saved;
    } catch {}
    const wanted = (typeof navigator !== 'undefined' && (navigator.languages || [navigator.language])) || [];
    for (const tag of wanted) {
        const code = String(tag).toLowerCase().split('-')[0];
        if (languages.some((l) => l.code === code)) return code;
    }
    return null;
}

export function useLocale() {
    const { locale = 'en' } = useRouter();
    return locale;
}
