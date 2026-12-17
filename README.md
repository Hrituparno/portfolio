# Hrituparno Chakraborty — Portfolio

Dark, single-page developer portfolio for a backend and applied AI engineer.

**Stack:** Next.js 14 (pages router), Tailwind CSS, lucide-react icons, self-hosted fonts via Fontsource (Plus Jakarta Sans, JetBrains Mono). No animation library: scroll fade-ins and count-up numbers use IntersectionObserver and respect "reduce motion".

## Page flow

`pages/index.js`: Navbar → Hero + trust/metric strip → Impact counters → Engineering-stack bento → Services grid → Featured projects → Work ethic (with experience code card) → Footer (contact)

## Editing content

Everything you'd change is in **`lib/content.js`**: copy, links, stats and projects.

- Search for `[YOUR_` to find every placeholder (résumé URL, internship, 4th project).
- A link left as a placeholder or empty is hidden automatically. A project without a demo shows "Demo coming soon".
- Résumé: put `resume.pdf` in `/public` and set `profile.resumeUrl = '/resume.pdf'`.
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
