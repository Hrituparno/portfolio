# Hrituparno Chakraborty — Portfolio

[![Quality checks](https://github.com/Hrituparno/portfolio/actions/workflows/quality.yml/badge.svg)](https://github.com/Hrituparno/portfolio/actions/workflows/quality.yml)

Dark, single-page developer portfolio for a backend and applied AI engineer.

**Stack:** Next.js 15 (pages router), Tailwind CSS, lucide-react icons, self-hosted fonts via Fontsource (Plus Jakarta Sans, JetBrains Mono). No animation library: scroll fade-ins and count-up numbers use IntersectionObserver and respect "reduce motion".

## Page flow

`pages/index.js`: Navbar → Hero + trust/metric strip → Impact counters → Engineering-stack bento → Services grid → Featured projects → Work ethic (with experience code card) → Footer (contact)

## Editing content

Everything you'd change is in **`lib/content.js`**: copy, links, stats and projects.

- Keep it in sync with the résumé at `public/Hrituparno_Chakraborty_Resume.pdf`: same projects, numbers and titles.
- A link left as a placeholder or empty is hidden automatically. A project without a demo shows "Demo coming soon".
- Résumé: replace `public/Hrituparno_Chakraborty_Resume.pdf` with a new file of the same name to update the download.
- Numbers (`hero.stats`, `impact.items`) count up on scroll. Set `decimals` for values like 99.9.

## Components

```
components/ui.js          Reveal (fade-up), Counter, SectionHeading, Monogram, isSet()
components/Navbar.js      Sticky glass navbar, active-section pill, mobile menu
components/Hero.js        Headline, CTAs, avatar/rating/stat strip
components/Impact.js      3-column animated counters
components/StackBento.js  3 feature cards + wide architecture card
components/Services.js    5-card asymmetric bento
components/Projects.js    2-column project cards
components/WorkEthic.js   Experience code card + 3 pillars
components/Footer.js      Brand, links, email/social (anchor: #contact)
```

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build
```

## Project screenshots

Save a 1280×800 screenshot to `public/projects/` (WebP or JPG, under ~150 KB) and add `image: '/projects/your-file.webp'` to that project in `lib/content.js`.

## Link previews and search

- `public/og-image.jpg` is the 1200×630 card shown when the link is shared on LinkedIn, Slack or WhatsApp.
- `profile.siteUrl` in `lib/content.js`, `public/robots.txt` and `public/sitemap.xml` hold the live address. Update all three if you add a custom domain.

## Languages (English, Spanish, Japanese)

- English is at `/`, Spanish at `/es`, Japanese at `/ja`. The globe menu in the navbar switches between them.
- First-time visitors whose browser is set to Spanish or Japanese go straight to that version: a tiny script in `pages/_document.js` decides before anything is drawn, so they never see English first. A visitor's choice is remembered in the browser (localStorage, not a cookie).
- English text lives in `lib/content.js`. `lib/content.es.js` and `lib/content.ja.js` hold only translated text; links, numbers and tech names come from the English file. Projects are matched by `id`; other lists by position.
- Each page gets only its own language's text at build time (`lib/content-server.js`), so visitors don't download all three.
- `npm run check:content` (also runs before every build) fails if a translation points at a project that doesn't exist, a project has no translation, a list's length differs, interface text is missing, or a number in an English sentence is missing from its translation.
- To add a language: add it to `languages` in `lib/i18n.js`, to `i18n.locales` in `next.config.js` and to the list in the boot script in `pages/_document.js`, then create `lib/content.<code>.js` and add it to `lib/content-server.js` and `scripts/check-content.mjs`.

## Live demo status

When someone opens the portfolio, each project's live demo gets one background request (`lib/useDemoStatus.js`). This wakes servers that sleep when idle, so a recruiter rarely waits after clicking, and each card shows Online, Waking up… or Not responding. Skipped for visitors in data-saver mode.

## Printing

Printing or saving as PDF gives a clean black-on-white version with every section visible and link addresses printed (print styles at the end of `styles/globals.css`).

## Quality checks

Every pull request and every push to `main` runs [`.github/workflows/quality.yml`](.github/workflows/quality.yml):

1. `npm run check:content`: translations match the English content (projects, lists, numbers)
2. `npm audit`: no high-severity vulnerabilities in dependencies
3. `npm run build`
4. `npm test`: Playwright tests in English, Spanish and Japanese, on desktop and phone: right language and headline, six unique translated project cards, every in-page link lands, zero WCAG 2.2 AA violations (axe), no sideways scrolling, printing shows every section, Spanish browsers go straight to `/es`, the CV downloads

Run them locally with `npm run build && npm test` (first time: `npx playwright install chromium`).
