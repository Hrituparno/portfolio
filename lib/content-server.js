// Server-side only (used in getStaticProps): builds the content for one language.
// Keeping this out of the browser bundle means each visitor downloads only their language.
import * as en from './content';
import es from './content.es';
import ja from './content.ja';
import { caseStudies } from './case-studies';
import caseStudiesEs from './case-studies.es';
import caseStudiesJa from './case-studies.ja';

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

const english = JSON.parse(JSON.stringify({ ...en, caseStudyIds: Object.keys(caseStudies) }));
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


// Case studies: English is the source, translations only hold text (same keys and list lengths)
const caseStudiesByLocale = {
    en: caseStudies,
    es: merge(caseStudies, caseStudiesEs),
    ja: merge(caseStudies, caseStudiesJa),
};

// Projects that have a case study, in the order they appear on the home page
export function caseStudyIds() {
    return english.projects.items.map((p) => p.id).filter((id) => caseStudies[id]);
}

// For pages/projects/[id].js
export function caseStudyPaths({ locales }) {
    const paths = [];
    for (const locale of locales) for (const id of caseStudyIds()) paths.push({ params: { id }, locale });
    return { paths, fallback: false };
}

export function caseStudyProps({ params, locale }) {
    const content = getContent(locale);
    const ids = caseStudyIds();
    const i = ids.indexOf(params.id);
    const project = content.projects.items.find((p) => p.id === params.id);
    const study = (caseStudiesByLocale[locale] || caseStudies)[params.id];
    const neighbour = (id) => (id ? { id, name: content.projects.items.find((p) => p.id === id).name } : null);
    return {
        props: {
            content,
            project,
            study,
            previous: neighbour(ids[i - 1]),
            next: neighbour(ids[i + 1]),
        },
    };
}
