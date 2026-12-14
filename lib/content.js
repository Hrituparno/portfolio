// All portfolio copy and links live here, so updates never require touching layout code.

export const profile = {
    name: 'Hrituparno Chakraborty',
    role: 'Applied AI Engineer',
    currently: 'Technical Mentor at MIT Pune (Kalvium)',
    email: 'hritupornochakraborty@gmail.com',
    location: 'India',
    github: 'https://github.com/Hrituparno',
    linkedin: 'https://www.linkedin.com/in/hrituparno-chakkraborty-6a0353230/',
    // Drop a resume.pdf into /public and set this to '/resume.pdf' to show the CV button.
    resumeUrl: '',
    photo: '/profile.jpg',
};

export const navLinks = [
    { label: 'Work', href: '#projects' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' },
];

export const projects = [
    {
        name: 'ScholarPulse',
        type: 'AI research assistant',
        featured: true,
        problem:
            'A literature review means hours of searching papers, skimming abstracts and stitching notes together by hand.',
        built:
            'A full-stack research assistant that pulls papers from arXiv, ranks them with semantic search and turns them into structured summaries and research directions. A Django REST API serves a Next.js front end, with a local LLM (Ollama) for reasoning and a classic-NLP pipeline in the cloud build.',
        outcomes: [
            'Live, end-to-end product: Next.js on Vercel, Django API on Render, Postgres on Neon',
            'Runs at zero hosting cost by swapping paid LLM APIs for local and classic NLP',
            'Rebuilt the original Streamlit prototype into a production-style web app',
        ],
        stack: ['Django REST', 'Next.js', 'Ollama', 'PostgreSQL', 'NLP'],
        demoUrl: 'https://scholarpulse-dun.vercel.app',
        codeUrl: '',
    },
    {
        name: 'NewsFlash X',
        type: 'AI news platform',
        problem:
            'News readers get one outlet’s framing and long articles they rarely have time to finish.',
        built:
            'A Flask news platform that aggregates live headlines and adds AI summaries, a multi-source bias view and audio briefings, in a fast glassmorphic UI with dark mode.',
        outcomes: [
            'Deployed on Vercel and running at $0/month on free tiers only',
            'Turns a full article into a short summary you can read or listen to',
        ],
        stack: ['Python', 'Flask', 'NewsAPI', 'LLM summaries', 'Vercel'],
        demoUrl: 'https://flask-news-oe9ssct64-hrituparnos-projects.vercel.app/',
        codeUrl: 'https://github.com/Hrituparno/Flask_News_App',
    },
    {
        name: 'IndiaTranslate',
        type: 'Multilingual NLP system',
        problem:
            'Most translation tools handle Indian languages poorly, and large translation models are heavy to run.',
        built:
            'A translation hub on Meta’s NLLB-200 and MarianMT transformers with automatic language detection and routing. A FastAPI backend serves a Streamlit front end.',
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
        'I’m an engineer who likes turning AI research ideas into things people can actually use. My work sits where LLMs meet solid software engineering: retrieval and summarisation pipelines, agent-style workflows and NLP systems, built and deployed end to end.',
        'Day to day I’m a Technical Mentor at MIT Pune (Kalvium), where I teach B.Tech students Python and C++ and guide their AI and LLM projects. Teaching keeps my fundamentals sharp, and explaining a system clearly is the fastest way to find its weak spots.',
        'I’m now looking for full-time Applied AI / GenAI engineering roles where I can ship AI features to real users.',
    ],
    focus: [
        'LLM pipelines: retrieval, summarisation, prompt design',
        'Agentic and multi-step AI workflows',
        'NLP systems on open-source transformer models',
        'Shipping full-stack AI apps on lean, low-cost infrastructure',
    ],
};

export const skills = [
    { title: 'Languages', items: ['Python', 'C++', 'JavaScript', 'Java', 'SQL'] },
    { title: 'AI / ML', items: ['LLMs', 'NLP', 'Deep Learning', 'RAG', 'Prompt Engineering', 'Transformers'] },
    { title: 'AI tooling', items: ['LangChain', 'CrewAI', 'Hugging Face', 'Ollama'] },
    { title: 'Backend & web', items: ['Django', 'FastAPI', 'Flask', 'Next.js', 'React', 'PostgreSQL'] },
    { title: 'Deploy', items: ['Vercel', 'Render', 'Neon', 'Git & GitHub'] },
];

export const experience = [
    {
        role: 'Technical Mentor – Computer Science',
        org: 'MIT Pune (Kalvium)',
        period: 'Present',
        points: [
            'Mentor B.Tech students in Python and C++ fundamentals and problem solving',
            'Guide student teams building AI and LLM-based projects from idea to demo',
        ],
    },
];

export const education = [
    { degree: 'M.Tech, Computer Science & Engineering', org: 'MAKAUT', period: '2022 – 2024' },
    { degree: 'B.Tech, Electrical Engineering', org: 'MAKAUT', period: '2018 – 2022' },
];
