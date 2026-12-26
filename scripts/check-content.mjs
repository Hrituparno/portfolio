// Fails (exit 1) when the Spanish or Japanese content drifts from the English source:
//  - a translated project whose id doesn't exist, or an English project with no translation
//  - a list matched by position (nav links, facts, stats…) with a different length
//  - interface text missing in a translation
//  - a number in an English sentence that's missing from its translation (e.g. 410 vs 280)
// Run: npm run check:content (also runs before every build)
import { readFileSync } from 'node:fs';

// The content files use `export` syntax in .js files. Node 22+ loads them directly,
// but Node 18/20 (used by some hosts, e.g. Netlify) refuse. Loading each file's
// source as an ES module from a data: URL works on every Node version from 18 up.
const load = (file) =>
    import('data:text/javascript;base64,' + Buffer.from(readFileSync(new URL(file, import.meta.url), 'utf8')).toString('base64'));

const enModule = await load('../lib/content.js');
const { default: es } = await load('../lib/content.es.js');
const { default: ja } = await load('../lib/content.ja.js');

const { caseStudies } = await load('../lib/case-studies.js');
const { default: csEs } = await load('../lib/case-studies.es.js');
const { default: csJa } = await load('../lib/case-studies.ja.js');

const en = { ...enModule };
const translations = { es, ja };
const errors = [];
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);
const numbers = (s) =>
    new Set((String(s).match(/\d+(?:[.,]\d+)*/g) || []).map((n) => n.replace(/[.,](?=\d{3}\b)/g, '').replace(',', '.')));

function compare(base, over, path, lang) {
    if (over === undefined) return;
    if (Array.isArray(base)) {
        if (!Array.isArray(over)) return errors.push(`${lang}: ${path} should be a list`);
        const byId = base.length && base.every((x) => isObj(x) && 'id' in x);
        if (byId) {
            const ids = new Set(base.map((x) => x.id));
            for (const t of over) {
                if (!t.id) errors.push(`${lang}: ${path} has an item without an id`);
                else if (!ids.has(t.id)) errors.push(`${lang}: ${path} translates "${t.id}", which isn't in content.js`);
            }
            for (const item of base) {
                const t = over.find((x) => x.id === item.id);
                if (!t) errors.push(`${lang}: ${path} has no translation for "${item.id}"`);
                else compare(item, t, `${path}[${item.id}]`, lang);
            }
            return;
        }
        if (over.length !== base.length) errors.push(`${lang}: ${path} has ${over.length} items, English has ${base.length}`);
        base.forEach((item, i) => compare(item, over[i], `${path}[${i}]`, lang));
        return;
    }
    if (isObj(base)) {
        if (!isObj(over)) return errors.push(`${lang}: ${path} should be an object`);
        for (const k of Object.keys(over)) if (!(k in base)) errors.push(`${lang}: ${path}.${k} doesn't exist in content.js`);
        for (const k of Object.keys(base)) compare(base[k], over[k], `${path}.${k}`, lang);
        return;
    }
    if (typeof base === 'string' && typeof over === 'string') {
        const got = numbers(over);
        for (const n of numbers(base)) if (!got.has(n)) errors.push(`${lang}: ${path} says ${n} in English but not in the translation`);
    }
}

function requireAll(base, over, path, lang) {
    for (const k of Object.keys(base)) {
        if (isObj(base[k])) requireAll(base[k], (over || {})[k], `${path}.${k}`, lang);
        else if (!over || over[k] === undefined) errors.push(`${lang}: interface text ${path}.${k} is missing`);
    }
}

for (const [lang, t] of Object.entries(translations)) {
    for (const key of Object.keys(t)) {
        if (!(key in en)) errors.push(`${lang}: section "${key}" doesn't exist in content.js`);
        else compare(en[key], t[key], key, lang);
    }
    requireAll(en.ui, t.ui, 'ui', lang);
    for (const p of en.projects.items) {
        const tp = (t.projects?.items || []).find((x) => x.id === p.id);
        if (!tp || !tp.summary) errors.push(`${lang}: project "${p.id}" has no translated summary`);
        if (p.demoNote && !tp?.demoNote) errors.push(`${lang}: project "${p.id}" has no translated demo note`);
    }
}

// Case studies: every one must belong to a real project and be fully translated
const projectIds = new Set(en.projects.items.map((p) => p.id));
for (const id of Object.keys(caseStudies)) if (!projectIds.has(id)) errors.push(`case study "${id}" has no matching project`);
for (const [lang, t] of Object.entries({ es: csEs, ja: csJa })) {
    for (const id of Object.keys(t)) if (!caseStudies[id]) errors.push(`${lang}: case study "${id}" isn't in case-studies.js`);
    for (const id of Object.keys(caseStudies)) {
        if (!t[id]) {
            errors.push(`${lang}: case study "${id}" isn't translated`);
            continue;
        }
        requireAll(caseStudies[id], t[id], `caseStudies.${id}`, lang);
        compare(caseStudies[id], t[id], `caseStudies.${id}`, lang);
    }
}

if (errors.length) {
    console.error(`Content check failed (${errors.length}):\n- ` + errors.join('\n- '));
    process.exit(1);
}
console.log(`Content check passed: ${Object.keys(translations).join(', ')} match the English content.`);
