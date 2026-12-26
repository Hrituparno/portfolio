// Server-side only (used in getStaticProps): builds the content for one language.
// Keeping this out of the browser bundle means each visitor downloads only their language.
import * as en from './content';
import es from './content.es';
import ja from './content.ja';

// Translation files only contain the text that changes. Everything else
// (links, numbers, tech names) comes from the English content.
// Lists whose items have an `id` (projects) are matched by id, so adding or
// reordering a project can never attach the wrong translation. Other lists
// (nav links, facts, stats…) are matched by position; scripts/check-content.mjs
// fails the build if their lengths ever differ.
function merge(base, over) {
    if (over === undefined || over === null) return base;
    if (Array.isArray(base) && Array.isArray(over)) {
        const byId = base.length > 0 && base.every((item) => item && typeof item === 'object' && 'id' in item);
        if (byId) {
            const translations = new Map(over.filter((t) => t && t.id).map((t) => [t.id, t]));
            return base.map((item) => merge(item, translations.get(item.id)));
        }
        return base.map((item, i) => merge(item, over[i]));
    }
    if (base && typeof base === 'object' && typeof over === 'object' && !Array.isArray(over)) {
        const out = { ...base };
        for (const key of Object.keys(over)) out[key] = merge(base[key], over[key]);
        return out;
    }
    return over;
}

const english = JSON.parse(JSON.stringify({ ...en }));
const byLocale = {
    en: english,
    es: merge(english, es),
    ja: merge(english, ja),
};

export function getContent(locale) {
    return byLocale[locale] || english;
}

// For pages: export const getStaticProps = contentProps;
export function contentProps({ locale }) {
    return { props: { content: getContent(locale) } };
}

