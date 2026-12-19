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
    email: 'hritupornochakraborty@gmail.com',
    github: 'https://github.com/Hrituparno',
    linkedin: 'https://www.linkedin.com/in/hrituparno-chakkraborty-6a0353230/',
    resumeUrl: '/Hrituparno_Chakraborty_Resume.pdf',
    photo: '/profile.jpg', // used for link previews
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
    headline: 'Building Intelligent AI Applications & Scalable Python Backends With Precision',
    sub: 'I build LLM applications, NLP pipelines, recommender systems and REST APIs in Python, and ship them end to end with tests, CI/CD and cloud deployments.',
    trust: {
        label: 'Academic Mentor at Kalvium (MIT Pune), guiding B.Tech CSE students',
        rating: '', // only add a rating if you can point to where it comes from
    },
    // value = the number that counts up (prefix/suffix around it); use text instead for a word like 'M.Tech'
    stats: [
        { value: 3, label: 'Live AI apps in production' },
        { value: 280, suffix: '+', label: 'Automated tests written' },
        { text: 'M.Tech', label: 'Computer Science & Engineering' },
    ],
};

export const impact = {
    title: 'Transforming Ideas Into Impact',
    items: [
        { value: 2.3, decimals: 1, suffix: 'x', title: 'Better than baseline', text: 'Recall@20 of my movie recommender vs. the popularity baseline on MovieLens' },
        { value: 4.6, decimals: 1, suffix: ' ms', title: 'p95 response time', text: 'Recommendations served uncached; 1.3 ms with Redis caching' },
        { value: 50, suffix: '%', title: 'Less model memory', text: 'IndiaTranslate after 8-bit quantization, lazy loading and LRU caching' },
    ],
};

// Top-row bento cards. "visual" picks the small illustration drawn in each card.
export const stack = {
    title: 'Discover My Engineering Stack',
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
        title: 'Where Clean Architecture Meets High Performance',
        text: 'Services built to keep working when things go wrong: cached, rate-limited, observable and covered by tests before they reach production.',
        points: ['Caching, rate limiting and graceful degradation', 'Cancellable background jobs with live progress', 'Unit, integration and regression tests in CI'],
        cta: { label: 'Explore Architecture', href: '#projects' },
    },
};

export const services = {
    title: 'What I Bring to the Table',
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
            text: 'Caching, Redis Streams and model quantization that keep systems fast on small servers.',
            href: '#project-movie-recommendation',
        },
        {
            icon: 'shield',
            title: 'Automated Testing & QA',
            text: '280+ pytest and Vitest tests across projects, with CI checks that catch regressions in code and model quality.',
            href: '#project-movie-recommendation',
        },
    ],
};

export const projects = {
    title: 'Turning Complex Code into Powerful Solutions',
    // To add a project, copy one of the entries below and fill in every field.
    items: [
        {
            id: 'movie-recommendation',
            category: 'ML Recommender Service',
            name: 'Movie Recommendation Service',
            summary:
                'A two-stage recommender over 62,423 MovieLens titles that blends co-occurrence, ALS collaborative filtering and content embeddings, reaching 2.3x the popularity baseline on Recall@20. Served by FastAPI at 4.6 ms p95 (1.3 ms cached with Redis), with genre filters, search, "More like this" picks and a YouTube trailer for every film, covered by 94 tests.',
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
            id: 'newsflash-x',
            category: 'AI News Platform',
            name: 'NewsFlash X',
            summary:
                'Groups coverage of each story across outlets and analyzes it with AI: summary, tone, clickbait rating and the other side, in one LLM call. Groq-to-Gemini failover and three-layer caching keep every request under 8 seconds.',
            stack: ['Python', 'Flask', 'Groq', 'Gemini', 'Transformers.js', 'PostgreSQL'],
            demoUrl: 'https://flask-news-app.vercel.app/',
            codeUrl: 'https://github.com/Hrituparno/Flask_News_App',
        },
        {
            id: 'indiatranslate',
            category: 'NLP Service',
            name: 'IndiaTranslate',
            summary:
                'Serves NLLB-200 and MarianMT transformer models through a FastAPI REST API with automatic language detection. 8-bit quantization, lazy loading and LRU caching cut model memory by about 50%.',
            stack: ['Python', 'FastAPI', 'Hugging Face', 'Streamlit'],
            demoUrl: '',
            codeUrl: 'https://github.com/Hrituparno/AI-Translation-Hub',
        },
        {
            id: 'ai-coding-agent',
            category: 'Multi-Agent System',
            name: 'AI Coding Agent',
            summary:
                'Specialized CrewAI agents on Gemini plan, write, debug and review code for any programming task you describe.',
            stack: ['Python', 'CrewAI', 'Gemini API'],
            demoUrl: '',
            codeUrl: 'https://github.com/Hrituparno/AI_Coding_Generator',
        },
    ],
};

// Shown as the "code card" in the work-ethic section, and linked from the nav as Experience.
export const experience = [
    { role: 'Academic Mentor, Computer Science', org: 'Kalvium (MIT Pune)', period: 'Aug 2025 – Present' },
    { role: 'M.Tech, Computer Science & Engineering', org: 'MAKAUT, Main Campus', period: '2022–2024' },
    { role: 'B.Tech, Electrical Engineering', org: 'Netaji Subhash Engineering College', period: '2018–2022' },
];

export const workEthic = {
    title: 'Engineering With Clarity & Ownership',
    lede: 'Good code is only half the job. The other half is making it easy for the next person to understand, run and trust it.',
    pillars: [
        { title: 'Clear technical documentation and structured Git workflows', text: 'READMEs, API docs and small, reviewed pull requests with meaningful commit history.' },
        { title: 'Fast, reliable debugging and production deployment', text: 'Reproduce, isolate, fix, add a test, then ship through the CI pipeline.' },
        { title: 'Continuous improvement through code reviews and mentorship', text: 'Reviewing student code at Kalvium keeps my own standards sharp.' },
    ],
    cta: 'Start a Conversation',
};
