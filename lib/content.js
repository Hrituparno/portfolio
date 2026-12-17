// ─────────────────────────────────────────────────────────────────────────────
// All portfolio copy, links and numbers live in this file.
// Anything in [SQUARE_BRACKETS] is a placeholder: search for "[YOUR_" and swap
// in your real values before merging. Every number shown on the site is here too,
// so double-check each one is accurate before it goes live.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
    name: 'Hrituparno Chakraborty',
    monogram: 'HC',
    role: 'Backend & Applied AI Engineer',
    email: 'hritupornochakraborty@gmail.com',
    github: 'https://github.com/Hrituparno',
    linkedin: 'https://www.linkedin.com/in/hrituparno-chakkraborty-6a0353230/',
    // Put resume.pdf in /public and change this to '/resume.pdf'
    resumeUrl: '[YOUR_RESUME_URL]',
    photo: '/profile.jpg',
};

export const navLinks = [
    { label: 'Home', href: '#top' },
    { label: 'Expertise', href: '#expertise' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export const hero = {
    badge: 'Open to backend & AI engineering roles',
    headline: 'Building Scalable Backend Systems & Intelligent Web Applications With Precision',
    sub: 'I design APIs and microservices that stay fast under load, then ship them end to end with clean, tested frontends and AI features that solve real problems.',
    trust: {
        label: 'Trusted by engineering teams & mentors',
        rating: '4.9/5', // [VERIFY] only keep this if you can point to where it comes from
    },
    // value = the number that counts up, suffix is shown after it
    stats: [
        { value: 5, suffix: '+', label: 'Months industry internship experience' },
        { value: 10, suffix: '+', label: 'Projects & microservices deployed' },
        { value: 99.9, decimals: 1, suffix: '%', label: 'Test coverage & code reliability' },
    ],
};

export const impact = {
    title: 'Transforming Ideas Into Impact',
    items: [
        { value: 15, suffix: '+', title: 'Projects built', text: 'Successful repositories, from APIs to full-stack AI apps' },
        { value: 40, suffix: '%', title: 'Performance optimization', text: 'Faster API response times after profiling and refactoring' },
        { value: 600, suffix: '+', title: 'Hackathons & mentorship', text: 'Peers mentored, plus a national hackathon finalist' },
    ],
};

// Top-row bento cards. "visual" picks the small illustration drawn in each card.
export const stack = {
    title: 'Discover My Engineering Stack',
    lede: 'The tools and patterns I use to take a service from first endpoint to production.',
    cards: [
        {
            title: 'Backend & Microservices',
            text: 'Scalable APIs in Java/Spring Boot and Python/Flask, designed as small services with clear boundaries.',
            tags: ['Java', 'Spring Boot', 'Python', 'Flask', 'Django'],
            visual: 'code',
        },
        {
            title: 'System Integration & DevOps',
            text: 'Docker images, CI/CD pipelines and automated tests that run on every push, deployed to Vercel, Render or AWS.',
            tags: ['Docker', 'GitHub Actions', 'Vercel', 'AWS'],
            visual: 'pipeline',
        },
        {
            title: 'Full-Stack Web Apps',
            text: 'Responsive React/Next.js frontends paired with secure PostgreSQL databases and clear UI flows.',
            tags: ['React', 'Next.js', 'PostgreSQL', 'Tailwind'],
            visual: 'browser',
        },
    ],
    highlight: {
        title: 'Where Clean Architecture Meets High Performance',
        text: 'Modular codebases, input validation and auth handled from day one, and services that are observable and ready for production traffic.',
        points: ['Security built in, not bolted on', 'Modular, testable codebases', 'Production-ready deployments'],
        cta: { label: 'Explore Architecture', href: '#projects' },
    },
};

export const services = {
    title: 'What I Bring to the Table',
    items: [
        {
            icon: 'server',
            title: 'API & Backend Engineering',
            text: 'Robust, well-documented RESTful APIs and microservices with versioning, validation and clear error handling.',
            href: '#project-scholarpulse',
        },
        {
            icon: 'sparkles',
            title: 'AI & Data Integration',
            text: 'LLM features (Gemini, Groq, local models), RSS and data pipelines, and automation that saves real hours.',
            href: '#project-newsflash-x',
        },
        {
            icon: 'layout',
            title: 'UI/UX & Frontend Craft',
            text: 'Wireframes turned into fast, accessible interfaces that people understand on the first try.',
            href: '#project-newsflash-x',
        },
        {
            icon: 'layers',
            title: 'Tech Stack & Codebase Scaling',
            text: 'Refactoring legacy code, untangling dependencies and tuning queries so systems stay efficient as they grow.',
            href: '#project-indiatranslate',
        },
        {
            icon: 'shield',
            title: 'Automated Testing & QA',
            text: 'Unit and integration test suites that catch regressions before they reach production.',
            href: '#experience',
        },
    ],
};

export const projects = {
    title: 'Turning Complex Code into Powerful Solutions',
    items: [
        {
            id: 'scholarpulse',
            category: 'Full-Stack AI',
            name: 'ScholarPulse',
            summary:
                'Literature reviews eat hours of searching and skimming papers. ScholarPulse pulls papers from arXiv, ranks them with semantic search and turns them into structured summaries through a Django REST API and a Next.js frontend.',
            stack: ['Python', 'Django REST', 'Next.js', 'PostgreSQL', 'Ollama'],
            demoUrl: 'https://scholarpulse-dun.vercel.app',
            codeUrl: '', // private repo, so the GitHub link is hidden
        },
        {
            id: 'newsflash-x',
            category: 'AI & Data Pipelines',
            name: 'NewsFlash X',
            summary:
                'Readers get one outlet’s framing and articles they never finish. NewsFlash X aggregates headlines from RSS feeds and adds AI summaries, a multi-source bias view and an “Ask today’s news” assistant.',
            stack: ['Python', 'Flask', 'RSS', 'LLM APIs', 'Vercel'],
            demoUrl: 'https://flask-news-app.vercel.app/',
            codeUrl: 'https://github.com/Hrituparno/Flask_News_App',
        },
        {
            id: 'indiatranslate',
            category: 'NLP Microservice',
            name: 'IndiaTranslate',
            summary:
                'Most translators handle Indian languages poorly and big models are heavy to run. IndiaTranslate serves NLLB-200 and MarianMT behind a FastAPI service with 8-bit quantization, covering 13+ Indian languages.',
            stack: ['Python', 'FastAPI', 'Transformers', 'Streamlit'],
            demoUrl: '',
            codeUrl: 'https://github.com/Hrituparno/AI-Translation-Hub',
        },
        {
            id: 'your-project',
            category: '[YOUR_PROJECT_CATEGORY]',
            name: '[YOUR_PROJECT_NAME]',
            summary:
                '[YOUR_PROJECT_PROBLEM — one sentence on the problem.] [YOUR_PROJECT_SOLUTION — one sentence on what you built and the result.]',
            stack: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
            demoUrl: '[YOUR_LIVE_DEMO_URL]',
            codeUrl: '[YOUR_GITHUB_URL]',
        },
    ],
};

// Shown as the "code card" in the work-ethic section, and linked from the nav as Experience.
export const experience = [
    { role: 'Technical Mentor', org: 'MIT Pune (Kalvium)', period: 'Present' },
    { role: '[YOUR_INTERNSHIP_ROLE]', org: '[YOUR_INTERNSHIP_COMPANY]', period: '[YOUR_DATES]' },
    { role: 'M.Tech, Computer Science', org: 'MAKAUT', period: '2022–2024' },
];

export const workEthic = {
    title: 'Engineering With Clarity & Ownership',
    lede: 'Good code is only half the job. The other half is making it easy for the next person to understand, run and trust it.',
    pillars: [
        { title: 'Clear technical documentation and structured Git workflows', text: 'READMEs, API docs and small, reviewed pull requests with meaningful commit history.' },
        { title: 'Fast, reliable debugging and production deployment', text: 'Reproduce, isolate, fix, add a test, then ship through the pipeline.' },
        { title: 'Continuous improvement through code reviews and mentorship', text: 'Reviewing code and mentoring students keeps my own standards sharp.' },
    ],
    cta: 'Start a Conversation',
};
