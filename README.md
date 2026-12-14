# Hrituparno Chakraborty — Portfolio

Personal portfolio for an Applied AI engineer: a fast, single-page site that puts projects first.

**Stack:** Next.js 14 (pages router) · Tailwind CSS · Framer Motion · lucide-react

## Structure

```
pages/index.js        Single page: Hero → Projects → About → Skills → Experience → Contact
components/           One component per section, plus Navbar, Footer, Layout and Reveal (scroll fade-in)
lib/content.js        All copy, links and project data — edit this file to update the site
styles/globals.css    Design tokens and shared component classes (.card, .btn-primary, .chip …)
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
