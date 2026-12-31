// ─────────────────────────────────────────────────────────────────────────────
// All portfolio copy, links and numbers live in this file.
// Everything here matches the résumé in /public — keep the two in sync:
// if you change a number or project on the résumé, change it here too.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
    name: 'Hrituparno Chakraborty',
    monogram: 'HC',
    role: 'AI Engineer & Python Backend Developer',
    location: 'Pune, India',
    timezone: 'IST (UTC+5:30)',
    email: 'hritupornochakraborty@gmail.com',
    github: 'https://github.com/Hrituparno',
    linkedin: 'https://www.linkedin.com/in/hrituparno-chakkraborty-6a0353230/',
    resumeUrl: '/Hrituparno_Chakraborty_Resume.pdf',
    // Live address of this site, used for link previews and search engines. Update it if you add a custom domain.
    siteUrl: 'https://portfolio-nu-eosin-50.vercel.app',
    ogImage: '/og-image.jpg', // 1200×630 preview shown when the link is shared
    cutout: '/profile-cutout.webp', // hero portrait, background removed
};

export const navLinks = [
    { label: 'Home', href: '#top' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export const hero = {
    badge: 'AI Engineer | Machine Learning | Python Backend',
    headline: 'I build AI systems and Python backends that run in production.',
    sub: 'I work on LLM applications, recommender systems and REST APIs, and ship them end to end with automated tests, CI/CD and monitoring. Five projects are live for you to try below.',
    // Quick facts European recruiters scan for first. Visa status intentionally left out.
    facts: [
        { label: 'Looking for', value: 'AI Engineer, Backend Engineer or SDE roles' },
        { label: 'Location', value: 'Pune, India · IST (UTC+5:30)' },
        { label: 'Open to', value: 'Relocation anywhere in Europe, or remote' },
        { label: 'Availability', value: 'Can start within 1 month' },
    ],
    // value = the number that counts up (prefix/suffix around it); use text instead for a word like 'M.Tech'
    stats: [
        { value: 5, label: 'Live apps in production' },
        { value: 950, suffix: '+', label: 'Automated tests written' },
        { text: 'M.Tech', label: 'Computer Science & Engineering' },
    ],
};

export const impact = {
    title: 'Results in numbers',
    items: [
        { value: 2.3, decimals: 1, suffix: 'x', title: 'Recall@20 vs. baseline', text: 'My movie recommender against the popularity baseline on MovieLens' },
        { value: 4.6, decimals: 1, suffix: ' ms', title: 'p95 response time', text: 'Recommendations served uncached; 1.3 ms with Redis caching' },
        { value: 50, suffix: '%', title: 'Less model memory', text: 'IndiaTranslate after 8-bit quantisation, lazy loading and LRU caching' },
    ],
};

// Top-row bento cards. "visual" picks the small illustration drawn in each card.
export const stack = {
    title: 'My engineering stack',
    lede: 'The tools and patterns I use to take an AI service from first endpoint to production.',
    cards: [
        {
            title: 'Backend & Microservices',
            text: 'REST APIs in FastAPI, Django REST Framework and Flask, with background jobs, caching, rate limiting and graceful fallbacks.',
            tags: ['Python', 'FastAPI', 'Django REST', 'Flask', 'Redis'],
            visual: 'code',
        },
        {
            title: 'System Integration & DevOps',
            text: 'Docker and Docker Compose, GitHub Actions CI with regression checks, Prometheus metrics, and deploys to Vercel, Render and Neon.',
            tags: ['Docker', 'GitHub Actions', 'Prometheus', 'Render'],
            visual: 'pipeline',
        },
        {
            title: 'Full-Stack Web Apps',
            text: 'Next.js and TypeScript frontends styled with Tailwind, backed by PostgreSQL and Redis.',
            tags: ['Next.js', 'TypeScript', 'React', 'PostgreSQL'],
            visual: 'browser',
        },
    ],
    highlight: {
        title: 'Built to keep working when things go wrong',
        text: 'Every service is cached, rate-limited, observable and covered by tests before it reaches production.',
        points: ['Caching, rate limiting and graceful degradation', 'Cancellable background jobs with live progress', 'Unit, integration and regression tests in CI'],
        cta: { label: 'Explore Architecture', href: '#projects' },
    },
};

export const services = {
    title: 'What I can do for your team',
    items: [
        {
            icon: 'server',
            title: 'API & Backend Engineering',
            text: 'Well-documented REST APIs and services, like the 8-endpoint Django REST pipeline behind ScholarPulse.',
            href: '#project-scholarpulse',
        },
        {
            icon: 'sparkles',
            title: 'AI & Data Integration',
            text: 'LLM features with Ollama, Groq and Gemini, semantic search, multi-agent systems and recommender models.',
            href: '#project-newsflash-x',
        },
        {
            icon: 'layout',
            title: 'UI/UX & Frontend Craft',
            text: 'Fast, accessible Next.js and TypeScript interfaces that make complex AI output easy to use.',
            href: '#project-scholarpulse',
        },
        {
            icon: 'layers',
            title: 'Tech Stack & Codebase Scaling',
            text: 'Caching, Redis Streams and model quantisation that keep systems fast on small servers.',
            href: '#project-movie-recommendation',
        },
        {
            icon: 'shield',
            title: 'Automated Testing & QA',
            text: '950+ automated tests across projects (pytest, Vitest and browser tests), with CI checks that catch regressions in code and model quality.',
            href: '#project-movie-recommendation',
        },
    ],
};

export const projects = {
    title: 'Projects you can try',
    // To add a project, copy one of the entries below and fill in every field.
    // Screenshots: save a 1280×800 image in /public/projects/ and add  image: '/projects/name.webp'
    items: [
        {
            id: 'movie-recommendation',
            category: 'ML Recommender Service',
            name: 'Movie Recommendation Service',
            summary:
                'A two-stage recommender over 62,423 MovieLens titles that reaches 2.3x the popularity baseline on Recall@20. FastAPI serves results at 4.6 ms p95 (1.3 ms cached with Redis), with search, genre filters and a trailer for every film. Covered by 114 tests.',
            stack: ['Python', 'FastAPI', 'NumPy', 'Redis Streams', 'Docker', 'Prometheus'],
            demoUrl: 'https://movie-recommendation-system-dl7j.onrender.com',
            demoNote: 'Hosted on a server that sleeps when idle, so the first load can take about a minute.',
            codeUrl: 'https://github.com/Hrituparno/Movie-Recommendation-System',
        },
        {
            id: 'scholarpulse',
            category: 'Full-Stack AI',
            name: 'ScholarPulse',
            summary:
                'Turns a research question into a cited literature review from arXiv papers, with no cloud AI. A 4-stage pipeline runs as background jobs behind 8 Django REST endpoints, uses local Ollama models with a TF-IDF fallback, and is covered by 188 automated tests.',
            stack: ['Python', 'Django REST', 'Next.js', 'TypeScript', 'Ollama', 'PostgreSQL'],
            demoUrl: 'https://scholarpulse-dun.vercel.app',
            codeUrl: 'https://github.com/Hrituparno/scholarpulse-showcase',
        },
        {
            id: 'haq',
            category: 'Fintech Agent',
            name: 'Haq',
            summary:
                'Helps people in India recover money from failed UPI bank payments and late refunds. A guarded agent reads a message, PDF or photo, drops any fact the text does not support, applies the official rule and prepares the complaint. Accuracy is measured on unseen messages, with 257 tests.',
            stack: ['Python', 'FastAPI', 'Next.js', 'TypeScript', 'PostgreSQL', 'Docker'],
            demoUrl: 'https://haq-38wg.onrender.com',
            demoNote: 'Hosted on a server that sleeps when idle, so the first load can take about a minute. Tap "See it with demo payments" to see it filled in.',
            codeUrl: 'https://github.com/Hrituparno/haq',
        },
        {
            id: 'newsflash-x',
            category: 'AI News Platform',
            name: 'NewsFlash X',
            summary:
                'Groups coverage of each story across outlets and analyses it with AI: summary, tone, clickbait rating and the other side, in one LLM call. Groq-to-Gemini failover and three-layer caching keep every request under 8 seconds.',
            stack: ['Python', 'Flask', 'Groq', 'Gemini', 'Transformers.js', 'PostgreSQL'],
            demoUrl: 'https://flask-news-app.vercel.app/',
            codeUrl: 'https://github.com/Hrituparno/Flask_News_App',
        },
        {
            id: 'indiatranslate',
            category: 'Language Learning & NLP',
            name: 'IndiaTranslate',
            summary:
                'Teaches 13 Indian languages through short, game-like lessons, and translates between them with NLLB-200 and MarianMT behind a FastAPI REST API. 8-bit quantisation, lazy loading and LRU caching cut model memory by about 50%.',
            stack: ['Python', 'FastAPI', 'Hugging Face', 'JavaScript'],
            demoUrl: 'https://ai-translation-hub.onrender.com',
            demoNote: 'Hosted on a small server that sleeps when idle, so the first load can take about a minute. Lessons work in full there; free-text translation needs a bigger server.',
            codeUrl: 'https://github.com/Hrituparno/AI-Translation-Hub',
        },
        {
            id: 'ai-coding-agent',
            category: 'Multi-Agent System',
            name: 'AI Coding Agent',
            summary:
                'Specialised CrewAI agents on Gemini plan, write, debug and review code for any programming task you describe.',
            stack: ['Python', 'CrewAI', 'Gemini API'],
            demoUrl: '',
            codeUrl: 'https://github.com/Hrituparno/AI_Coding_Generator',
        },
    ],
};

// Shown as the "code card" in the work-ethic section, and linked from the nav as Experience.
// Shown as a CV-style timeline in the Experience section. Keep in sync with the CV.
export const experience = [
    {
        kind: 'work',
        role: 'Academic Mentor, Computer Science',
        org: 'Kalvium (MIT Pune)',
        place: 'Pune, India',
        period: 'Aug 2025 – Present',
        points: [
            'Mentor B.Tech CSE students in Python and C++ fundamentals and problem solving',
            'Guide student teams building LLM and AI projects, and review their code',
        ],
    },
    {
        kind: 'education',
        role: 'M.Tech, Computer Science & Engineering',
        org: 'MAKAUT, Main Campus',
        place: 'Kolkata, India',
        period: '2022 – 2024',
    },
    {
        kind: 'education',
        role: 'B.Tech, Electrical Engineering',
        org: 'Netaji Subhash Engineering College',
        place: 'Kolkata, India',
        period: '2018 – 2022',
    },
];

export const workEthic = {
    title: 'Clear, reliable engineering',
    lede: 'Good code is only half the job. The other half is making it easy for the next person to understand, run and trust it.',
    pillars: [
        { title: 'Clear technical documentation and structured Git workflows', text: 'READMEs, API docs and small, reviewed pull requests with meaningful commit history.' },
        { title: 'Fast, reliable debugging and production deployment', text: 'Reproduce, isolate, fix, add a test, then ship through the CI pipeline.' },
        { title: 'Continuous improvement through code reviews and mentorship', text: 'Reviewing student code at Kalvium keeps my own standards sharp.' },
    ],
    cta: 'Get in touch',
};

// Interface text: buttons, labels and small print. Translated in content.es.js and content.ja.js.
export const ui = {
    metaDescription:
        'AI engineer and Python backend developer building LLM applications, NLP pipelines, recommender systems and REST APIs, shipped end to end with tests and CI/CD.',
    skipToContent: 'Skip to content',
    backToTop: 'back to top',
    contactMe: 'Contact me',
    navPrimary: 'Main navigation',
    navMobile: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    greeting: 'Hi, I’m',
    greetingSuffix: '.',
    viewProjects: 'View Projects',
    downloadCv: 'Download CV',
    cvLanguageNote: '', // shown after the CV button when the CV isn't in this language
    focusLabel: 'Focus',
    focusValue: 'AI + Python Backend',
    openToWork: 'Open to work',
    keyFacts: 'Key facts',
    portraitOf: 'Portrait of',
    newTab: '(opens in a new tab)',
    kickers: { stack: 'Engineering stack', services: 'Expertise', projects: 'Featured work', howIWork: 'How I work' },
    tools: 'Tools',
    viewDetails: 'View Details',
    allRepos: 'All repositories',
    live: 'Live',
    // Live status of each demo, shown on its card (see lib/useDemoStatus.js)
    status: { checking: 'Live', waking: 'Waking up…', ready: 'Online', down: 'Not responding' },
    liveDemo: 'Live Demo',
    githubRepo: 'GitHub Repo',
    privateRepo: 'Private repository',
    screenshotOf: 'Screenshot of',
    techStack: 'Tech stack',
    timelineTitle: 'Experience & education',
    basedIn: 'Based in',
    mailSubject: 'Hello Hrituparno',
    footerTagline: 'Building reliable backends and intelligent web apps.',
    navigate: 'Navigate',
    getInTouch: 'Get in touch',
    copyEmail: 'Copy email address',
    emailCopied: 'Email address copied',
    rights: 'All rights reserved.',
    privacy: 'No cookies, no tracking. Built with Next.js & Tailwind CSS.',
    caseStudy: {
        read: 'Read the case study',
        allProjects: 'All projects',
        role: 'My role',
        atAGlance: 'At a glance',
        problem: 'The problem',
        how: 'How it works',
        decisions: 'Key decisions',
        why: 'Why',
        tradeoff: 'Trade-off',
        results: 'Results',
        caveat: 'Worth knowing',
        next: 'What I’d do next',
        previous: 'Previous case study',
        nextStudy: 'Next case study',
        source: 'Figures come from the project’s own README and evaluation.',
        readSource: 'Read the full README',
    },
    notFound: {
        pageTitle: 'Page not found',
        title: 'This page doesn’t exist',
        text: 'The link may be old. Everything is on one page now: projects, experience and contact details.',
        cta: 'Go to the portfolio',
    },
};
