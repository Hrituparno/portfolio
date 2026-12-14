// All portfolio copy and links live here, so updates never require touching layout code.

export const profile = {
    name: 'Hrituparno Chakraborty',
    firstName: 'Hrituparno',
    role: 'Applied AI Engineer',
    currently: 'Technical Mentor at MIT Pune (Kalvium)',
    lookingFor: 'Applied AI and GenAI engineering roles',
    email: 'hritupornochakraborty@gmail.com',
    github: 'https://github.com/Hrituparno',
    linkedin: 'https://www.linkedin.com/in/hrituparno-chakkraborty-6a0353230/',
    // Drop a resume.pdf into /public and set this to '/resume.pdf' to show the résumé link.
    resumeUrl: '',
    photo: '/profile.jpg',
};

export const navLinks = [
    { label: 'Projects', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Toolkit', href: '#toolkit' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

// The first project is shown as the flagship.
export const projects = [
    {
        name: 'ScholarPulse',
        oneLiner: 'A research assistant that reads the papers so you can start writing sooner.',
        problem:
            'A literature review means hours of searching papers, skimming abstracts and stitching notes together by hand.',
        built:
            'A full-stack assistant that pulls papers from arXiv, ranks them with semantic search and turns them into structured summaries and research directions. A Django REST API serves a Next.js front end, with a local LLM (Ollama) for reasoning and a classic-NLP pipeline in the cloud build.',
        outcomes: [
            'Live end to end: Next.js on Vercel, Django API on Render, Postgres on Neon',
            'Runs at zero hosting cost by replacing paid LLM APIs with local and classic NLP',
            'Grew from a Streamlit prototype into a production-style web app',
        ],
        stack: ['Django REST', 'Next.js', 'Ollama', 'PostgreSQL', 'NLP'],
        demoUrl: 'https://scholarpulse-dun.vercel.app',
        codeUrl: '',
    },
    {
        name: 'NewsFlash X',
        oneLiner: 'The day’s news, summarised, compared across sources and ready to listen to.',
        problem:
            'Readers get one outlet’s framing and long articles they rarely have time to finish.',
        built:
            'A Flask news platform that aggregates live headlines and adds AI summaries, a multi-source bias view and audio briefings, in a fast interface with dark mode.',
        outcomes: [
            'Deployed on Vercel, running at $0 a month on free tiers only',
            'Turns a full article into a short summary you can read or listen to',
        ],
        stack: ['Python', 'Flask', 'NewsAPI', 'LLM summaries', 'Vercel'],
        demoUrl: 'https://flask-news-oe9ssct64-hrituparnos-projects.vercel.app/',
        codeUrl: 'https://github.com/Hrituparno/Flask_News_App',
    },
    {
        name: 'IndiaTranslate',
        oneLiner: 'Translation across Indian languages on open-source transformer models.',
        problem:
            'Most translation tools handle Indian languages poorly, and large translation models are heavy to run.',
        built:
            'A translation hub on Meta’s NLLB-200 and MarianMT models with automatic language detection and routing. A FastAPI backend serves a Streamlit front end.',
        outcomes: [
            'Translates across 13+ Indian languages',
            '8-bit quantization and lazy model loading keep memory use low',
            'Beam-search tuning for more fluent output',
        ],
        stack: ['FastAPI', 'Transformers', 'NLLB-200', 'MarianMT', 'Streamlit'],
        demoUrl: '',
        codeUrl: 'https://github.com/Hrituparno/AI-Translation-Hub',
    },
];

export const about = {
    paragraphs: [
        'I like the moment a research idea stops being a PDF and starts being something a person can click. My work sits where LLMs meet ordinary, solid software engineering: retrieval and summarisation pipelines, multi-step agent workflows and NLP systems, built and deployed end to end.',
        'Day to day I’m a Technical Mentor at MIT Pune (Kalvium), teaching B.Tech students Python and C++ and guiding their AI and LLM projects. Teaching keeps my fundamentals honest: explaining a system clearly is the fastest way to find where it’s weak.',
        'I’m looking for a full-time applied AI or GenAI engineering role where I can ship AI features to real users.',
    ],
};

export const skills = [
    { title: 'Languages', items: ['Python', 'C++', 'JavaScript', 'Java', 'SQL'] },
    { title: 'AI and ML', items: ['LLMs', 'NLP', 'RAG', 'prompt engineering', 'transformers', 'deep learning'] },
    { title: 'AI tooling', items: ['LangChain', 'CrewAI', 'Hugging Face', 'Ollama'] },
    { title: 'Backend and web', items: ['Django', 'FastAPI', 'Flask', 'Next.js', 'React', 'PostgreSQL'] },
    { title: 'Shipping', items: ['Vercel', 'Render', 'Neon', 'Git and GitHub'] },
];

export const experience = [
    {
        role: 'Technical Mentor, Computer Science',
        org: 'MIT Pune (Kalvium)',
        period: 'Now',
        points: [
            'Mentor B.Tech students in Python, C++ and problem solving',
            'Guide student teams building AI and LLM projects from idea to demo',
        ],
    },
];

export const education = [
    { degree: 'M.Tech, Computer Science and Engineering', org: 'MAKAUT', period: '2022–2024' },
    { degree: 'B.Tech, Electrical Engineering', org: 'MAKAUT', period: '2018–2022' },
];
