import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Each language's home page, with a word from its headline
const pages = [
    { path: '/', lang: 'en', headline: 'I build AI systems' },
    { path: '/es', lang: 'es', headline: 'Construyo sistemas' },
    { path: '/ja', lang: 'ja', headline: '本番環境で動く' },
];

// Never depend on the live demos being awake: answer the wake-up pings locally
test.beforeEach(async ({ page }) => {
    await page.route(/onrender\.com|vercel\.app/, (route) => route.fulfill({ status: 200, body: 'ok' }));
});

for (const { path, lang, headline } of pages) {
    test.describe(`${lang} page`, () => {
        test('renders in the right language with no errors', async ({ page }) => {
            const errors = [];
            page.on('pageerror', (e) => errors.push(e.message));
            await page.goto(path);
            await expect(page.locator('html')).toHaveAttribute('lang', lang);
            await expect(page.locator('h1')).toContainText(headline);
            expect(errors).toEqual([]);
        });

        test('every project card has a translated, unique description', async ({ page }) => {
            await page.goto(path);
            const cards = page.locator('article[id^="project-"]');
            await expect(cards).toHaveCount(6);
            const summaries = await cards.locator('h3 + p').allInnerTexts();
            expect(new Set(summaries).size).toBe(summaries.length);
            if (lang !== 'en') {
                // No English project text left on a translated page
                for (const s of summaries) expect(s).not.toMatch(/\b(the|and|with|that)\b/);
            }
        });

        test('in-page links all land on a section', async ({ page }) => {
            await page.goto(path);
            const missing = await page.evaluate(() =>
                [...new Set([...document.querySelectorAll('a[href^="#"]')].map((a) => a.getAttribute('href')))]
                    .filter((h) => h.length > 1 && !document.getElementById(h.slice(1)))
            );
            expect(missing).toEqual([]);
        });

        test('has no accessibility violations (WCAG 2.2 AA)', async ({ page }) => {
            await page.goto(path);
            // Scroll through so every section has faded in
            await page.evaluate(async () => {
                for (let y = 0; y < document.body.scrollHeight; y += 400) {
                    window.scrollTo(0, y);
                    await new Promise((r) => setTimeout(r, 40));
                }
            });
            await page.waitForTimeout(800);
            const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa']).analyze();
            expect(results.violations.map((v) => `${v.id}: ${v.help} -> ${v.nodes.map((n) => `${n.target.join(' ')} (${(n.any[0] || {}).message || ''})`).join('; ')}`)).toEqual([]);
        });

        test('nothing scrolls sideways', async ({ page }) => {
            await page.goto(path);
            const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
            expect(overflow).toBeLessThanOrEqual(0);
        });
    });
}

test('printing shows every section', async ({ page }) => {
    await page.goto('/');
    await page.emulateMedia({ media: 'print' });
    const hidden = await page.evaluate(() => [...document.querySelectorAll('.reveal')].filter((e) => getComputedStyle(e).opacity === '0').length);
    expect(hidden).toBe(0);
});

test('a Spanish browser goes straight to /es without showing English', async ({ browser }) => {
    const context = await browser.newContext({ locale: 'es-ES' });
    const page = await context.newPage();
    await page.route(/onrender\.com|vercel\.app/, (route) => route.fulfill({ status: 200, body: 'ok' }));
    await page.goto('/');
    await expect(page).toHaveURL(/\/es$/);
    await expect(page.locator('h1')).toContainText('Construyo');
    await context.close();
});

test('the CV downloads', async ({ request }) => {
    const res = await request.get('/Hrituparno_Chakraborty_Resume.pdf');
    expect(res.status()).toBe(200);
    expect(res.headers()['content-type']).toContain('pdf');
});
