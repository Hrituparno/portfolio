# Hrituparno Chakraborty — Portfolio

Personal portfolio for an Applied AI engineer: a fast, single-page site that puts projects first.

**Stack:** Next.js 14 (pages router), Tailwind CSS, self-hosted fonts via Fontsource (Bricolage Grotesque, Source Serif 4)

**Design:** an annotated research paper. Cool paper background, navy ink, cobalt for actions and a highlighter yellow for emphasis. Each section keeps its heading in a left margin column. The only ambient motion is the highlighter sweep in the hero, which is static for visitors who turn off animations.

## Structure

```
pages/index.js        Single page: Hero → Projects → About → Skills → Experience → Contact
components/           One component per section, plus Navbar, Layout and Section (margin layout)
lib/content.js        All copy, links and project data — edit this file to update the site
styles/globals.css    Shared classes (.margin-grid, .btn-solid, .link, .hl highlighter); colours live in tailwind.config.js
public/               profile.jpg, favicon.svg (add resume.pdf here)
```

Old URLs (`/about`, `/projects`, …) redirect to their section on the home page (see `next.config.js`).

## Updating content

Everything text-related lives in `lib/content.js`:

- **Projects:** each entry has `problem`, `built`, `outcomes`, `stack`, `demoUrl` and `codeUrl`. Leave a URL empty to hide that button.
- **Résumé button:** add `public/resume.pdf` and set `profile.resumeUrl = '/resume.pdf'`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
```

## Contact form

The form has no backend. It opens the visitor's email app with the message pre-filled, so every message reaches the inbox.
