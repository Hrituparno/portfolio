// Case studies, one per project id (shown at /projects/<id>).
// Every figure here comes from the project's own README or architecture doc:
// update them together. Translations: case-studies.es.js and case-studies.ja.js
// (same keys and list lengths; scripts/check-content.mjs enforces it).

export const caseStudies = {
    'movie-recommendation': {
        tagline: 'Personalised film picks from 62,423 titles, served in milliseconds and updated as people rate.',
        role: 'Solo project: design, modelling, evaluation and deployment',
        glance: [
            { value: '2.3x', label: 'Recall@20 against the popularity baseline' },
            { value: '4.6 ms', label: 'p95 response, uncached (1.3 ms cached)' },
            { value: '0%', label: 'back-to-back films from one series (0.88% without the rule)' },
            { value: '114', label: 'automated tests, run against two storage backends' },
        ],
        problem: [
            'My first GitHub project was a notebook: TF-IDF title search plus “people who liked this also liked” for a single film. It could not serve real users, learn from their ratings or show whether its suggestions were any good.',
            'I rebuilt it as a service that answers in milliseconds, updates a person’s profile as they rate films, and is judged by offline evaluation instead of by eye.',
        ],
        flow: [
            { label: 'Request', detail: 'Cached per user and profile version. A new rating invalidates the cache.' },
            { label: 'Candidates', detail: 'Three retrievers blended (co-occurrence, ALS, content embeddings) into 100 candidates in about 2 ms.' },
            { label: 'Ranking', detail: 'Similarity, recency, rating confidence and genre affinity, then a diversity re-rank and franchise rules.' },
            { label: 'Response', detail: 'A personalised list, or cached trending films if the time budget runs out. Never an error.' },
            { label: 'Events', detail: 'Ratings flow through Redis Streams to a worker that updates the profile exactly once.' },
        ],
        decisions: [
            {
                title: 'Two stages sharing one time budget',
                why: 'Retrieval keeps ranking cheap, and a shared budget means a slow request falls back to trending films instead of failing.',
                tradeoff: 'A fallback list is less personal. Fallbacks are never cached, so the next request tries again.',
            },
            {
                title: 'Blend three retrievers instead of trusting one model',
                why: 'Blended candidates reached 0.198 Recall@20, against 0.174 for ALS alone.',
                tradeoff: 'More weights to tune. A tuner with nested time-based splits chooses them, and CI runs it on every push.',
            },
            {
                title: 'Diversity rules over raw accuracy',
                why: 'No list shows two films from the same series back to back, which happened in 0.88% of adjacent pairs without the rule.',
                tradeoff: 'NDCG@10 drops from 0.085 to 0.081. A learned ranker is the planned way to win it back.',
            },
            {
                title: 'Events accepted exactly once',
                why: 'A retried rating must not count twice. Each event id is accepted once, and the worker ignores redelivered events.',
                tradeoff: 'Extra Redis keys for every event.',
            },
        ],
        results: [
            'Recall@20 of 0.1974 against 0.0845 for the popularity baseline, on MovieLens with each user’s last five ratings held out by time.',
            'Tuning raised the served pipeline’s Recall@20 by 6.9%, judged on a test split the tuner never saw.',
            'p95 of 4.64 ms uncached and 1.27 ms cached, measured over HTTP against a local API, worker and Redis.',
            '114 tests run every API test against both the in-memory and the Redis backend, including Redis failing mid-run.',
        ],
        caveat: 'Scores come from MovieLens latest-small with a time-based split, so they are not comparable with other splits. Latency comes from a local benchmark; the live demo runs on a much smaller server.',
        next: [
            'A learned ranker (LightGBM on the same features) to close the NDCG gap',
            'Rebuild item statistics regularly from logged ratings, not only on deploy',
            'Partition the event stream by user so several workers can run safely',
            'A sentence-embedding model for plot similarity once memory allows',
        ],
    },

    scholarpulse: {
        tagline: 'Turns a research question into a cited literature review from arXiv, without sending anything to a cloud AI.',
        role: 'Solo project: API, research pipeline, web app and deployment',
        glance: [
            { value: '4', label: 'pipeline stages, run as cancellable background jobs' },
            { value: '8', label: 'REST endpoints in Django REST Framework' },
            { value: '188', label: 'automated tests (164 pytest, 24 Vitest)' },
            { value: '512 MB', label: 'server it runs on, using the built-in NLP engine' },
        ],
        problem: [
            'A literature review starts with hours of searching, skimming abstracts and copying findings into a table. General chatbots speed this up but invent citations.',
            'ScholarPulse finds the papers, takes each one’s objective, method, results and limitations from its abstract, and writes a short answer where every finding links to its paper.',
        ],
        flow: [
            { label: 'Question', detail: 'The Next.js app sends it to the Django API, which starts a background job.' },
            { label: 'Search', detail: 'The question’s key phrases become an arXiv query, with optional year filter.' },
            { label: 'Extract', detail: 'Cue phrases pick the sentences stating each paper’s objective, method, results and limitations.' },
            { label: 'Propose', detail: 'A local model through Ollama suggests research ideas, or the built-in NLP engine does.' },
            { label: 'Report', detail: 'An answer with numbered citations, saved to PostgreSQL with its own link.' },
        ],
        decisions: [
            {
                title: 'Extract the facts, generate only the synthesis',
                why: 'Each paper’s fields are sentences copied from its own abstract, so the most citable part of the output cannot be invented.',
                tradeoff: 'Extracted findings read less smoothly than generated ones.',
            },
            {
                title: 'Local AI, with a fallback that needs no model',
                why: 'A model running through Ollama keeps questions private and needs no API keys. TF-IDF and scikit-learn keep the app useful where no model fits.',
                tradeoff: 'A local model takes 1–3 minutes per search on a CPU, so the live demo uses the built-in engine.',
            },
            {
                title: 'Background jobs with progress polling',
                why: 'A local model can take longer than an HTTP request should wait. Jobs report real progress, can be stopped, and are marked interrupted if the server restarts.',
                tradeoff: 'The worker runs inside the API process. A dedicated job queue is on the roadmap.',
            },
            {
                title: 'Built for small, sleeping servers',
                why: 'PostgreSQL through DATABASE_URL survives disk wipes, and the interface explains a slow first start instead of failing.',
                tradeoff: 'The first search after a quiet spell can take about a minute.',
            },
        ],
        results: [
            '188 tests run offline, with the local model, arXiv and Semantic Scholar simulated, on both SQLite and PostgreSQL 16.',
            'CI on every push: ruff, ESLint, strict TypeScript, Django deploy and migration checks, tests on Python 3.11 and 3.12, and a production build.',
            'End-to-end browser checks of the whole journey: search, live progress, cited answer, follow-up questions, comparison table, exports and phone layout.',
            'References export as BibTeX or RIS for Overleaf, Zotero and Mendeley; the comparison table as CSV.',
        ],
        caveat: 'The source code is private. A walkthrough or access to the code is available to recruiters and interviewers on request.',
        next: [
            'Stream the local model’s output token by token',
            'A dedicated job queue for several workers',
            'Sign-in, so each user has a private library',
            'More sources (Semantic Scholar, PubMed) and full-text PDF reading',
        ],
    },

    haq: {
        tagline: 'An agent that finds money people are owed after failed UPI payments and late refunds, and prepares the complaint.',
        role: 'Solo project: product, agent design, evaluation and web app',
        glance: [
            { value: '93%', label: 'of unseen messages understood (56 of 60)' },
            { value: '0', label: 'false claims raised, on 29 test messages and 438 bank alerts written by others' },
            { value: '9 / 10', label: 'scam messages caught' },
            { value: '2', label: 'scripts read: English and Hindi (Devanagari)' },
        ],
        problem: [
            'When a UPI payment fails, an RBI rule says the money should come back within one day for a transfer to a person, or five for a merchant. After that the bank owes ₹100 a day.',
            'Most people never claim it: the rule is obscure, the deadline is easy to miss and the complaint is tedious to write. Haq reads the message or document a person already has, works out who owes them what, and prepares the complaint. The person confirms the facts and sends it themselves.',
        ],
        flow: [
            { label: 'Safety check', detail: 'Scams, and text that tries to give the agent orders, are stopped first.' },
            { label: 'Read', detail: 'A built-in pattern reader, or a local model through Ollama, reads the message, PDF or photo.' },
            { label: 'Ground', detail: 'Any amount, date or name not backed by the message is dropped.' },
            { label: 'Apply the rule', detail: 'The official RBI rule and the deadline are calculated in plain code.' },
            { label: 'Open the case', detail: 'The case tracks the deadline and prepares the complaint for the user to check and send.' },
        ],
        decisions: [
            {
                title: 'A guard the planner cannot bypass',
                why: 'A planner picks each step, but a guard allows a tool only when its preconditions hold. No path skips the safety check or opens a case without an amount.',
                tradeoff: 'Less flexible than a free-running agent, which is the point when money is involved.',
            },
            {
                title: 'Facts must appear in the message',
                why: 'Amounts, dates, names and references that the text does not back are dropped before anything is decided.',
                tradeoff: 'Some true facts get dropped, so the user is asked to confirm them instead.',
            },
            {
                title: 'Money and dates in plain code',
                why: 'The model never calculates and never writes the letter. Rules live in tested code that can be read and checked.',
                tradeoff: 'Every new rule has to be written by hand.',
            },
            {
                title: 'Ask instead of guessing',
                why: 'Three rounds of adding patterns barely moved accuracy. Asking one question when unsure, ignoring the help lines banks add to alerts and reading Hindi script took it from 70% to 93%.',
                tradeoff: 'Messy messages get more questions.',
            },
        ],
        results: [
            'Four evaluation rounds, each on a new unseen set: 78%, 78%, 70%, then 93% of messages understood.',
            'On the last set: the right amount 25 of 31 times, the right date 28 of 31, the right refund deadline 9 of 10.',
            'On 438 ordinary bank alerts written by others: no false claims, and needless questions cut from 37 to 5.',
            'Awkward messages such as “1.5 lakh” or three payments in one SMS: 45 of 48 now end handled, with one question, or with who to contact (up from 9).',
        ],
        caveat: 'The same person wrote the test messages and the reader, so accuracy on real messages is probably lower. Every score is for the built-in reader; the language-model reader is supported but not yet scored.',
        next: [
            'Score the language-model reader next to the built-in one',
            'Evaluate on real, consented messages instead of synthetic sets',
            'Accounts, so a case follows a person across devices',
            'Deadline reminders that reach the user without opening the app',
        ],
    },

    'newsflash-x': {
        tagline: 'An international news reader that groups each story across outlets, compares how they cover it and checks their numbers.',
        role: 'Solo project: backend, clustering and analysis, web app and testing',
        glance: [
            { value: '42', label: 'feeds from 12 publishers, plus worldwide GDELT search' },
            { value: '8 s', label: 'hard budget for every request on serverless functions' },
            { value: '30 ms', label: 'to cluster 150 stories into events (11 ms warm)' },
            { value: '391', label: 'tests: 364 pytest, 7 Node and 20 browser' },
        ],
        problem: [
            'Most news apps show one outlet’s framing and leave readers to compare. NewsFlash X groups each event across outlets, highlights the words only one outlet chose, flags figures that conflict, and explains a story’s tone and missing context.',
            'It had to work with no API keys at all, and answer within 8 seconds on serverless functions with no background workers.',
        ],
        flow: [
            { label: 'Fetch', detail: 'Publisher RSS feeds in parallel: 3 s per feed, 6 s for a page. Slow feeds are skipped.' },
            { label: 'Cluster', detail: 'Stories become word-and-name signatures and are grouped into events with star clustering.' },
            { label: 'Compare', detail: 'Rules check deaths, arrests and other figures across outlets, and flag loaded word choices.' },
            { label: 'Analyse', detail: 'One LLM call returns summary, tone, the other side and missing context, or an extractive engine does.' },
            { label: 'Cache', detail: 'CDN, server memory and the browser each keep results, so repeat visits cost almost nothing.' },
        ],
        decisions: [
            {
                title: 'Publisher feeds instead of a news API',
                why: 'The news API’s free plan is for development only and delays articles by 24 hours. Publisher feeds are real-time.',
                tradeoff: 'Every feed has quirks, from RDF dates to photos hidden in HTML. Each has a targeted fix and a test.',
            },
            {
                title: 'Rules for numbers, not AI',
                why: 'The numbers check exists to catch figures that do not match, and language models invent numbers. Every figure shown is copied from a publisher.',
                tradeoff: 'Hand-written extraction rules, with tests for traps such as years, ages and “diesel”.',
            },
            {
                title: 'Names weighted by how rare they are',
                why: 'Famous names alone merged different events. Requiring a shared event word and weighting names by rarity fixed it, tuned on 18 hard pairs from real headlines.',
                tradeoff: 'The thresholds are hand-tuned. Learning them from labelled pairs is next.',
            },
            {
                title: 'Every feature works without a key',
                why: 'Quotas, retired models and missing keys are a when, not an if. An extractive engine takes over, clearly labelled.',
                tradeoff: 'Without a model, summaries quote the article instead of paraphrasing it.',
            },
        ],
        results: [
            '364 pytest tests (19 against a real PostgreSQL), 7 Node tests and 20 browser tests with axe accessibility checks in light and dark mode, all without network.',
            'A live smoke check runs every 6 hours against today’s news. It exists because “RBI” once matched “Serbia” while every unit test passed.',
            'Function runs per page view cut from about 11 to 1 by moving static files to the CDN.',
            'Semantic search runs a 23 MB model in the reader’s browser, so questions never leave the device.',
        ],
        caveat: 'Headlines and summaries belong to their publishers; NewsFlash X shows them as published in their feeds and links back to the original.',
        next: [
            'Move caches and rate limits to a shared store as traffic grows',
            'Refresh feeds on a schedule instead of on request',
            'Learn the clustering thresholds from labelled pairs',
            'Use the on-device embeddings for clustering too',
        ],
    },
};
