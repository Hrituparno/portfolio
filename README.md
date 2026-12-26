# Hrituparno Chakraborty — Portfolio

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
- First-time visitors whose browser is set to Spanish or Japanese are moved to that version automatically. A visitor's choice is remembered in the browser (localStorage, not a cookie).
- English text lives in `lib/content.js`. `lib/content.es.js` and `lib/content.ja.js` hold only the translated text; links, numbers and tech names are taken from the English file. **Keep lists in the same order** in all three files.
- When you change English text, update the same line in both translation files.
- To add a language: add it to `languages` in `lib/i18n.js` and to `i18n.locales` in `next.config.js`, then create `lib/content.<code>.js`.
