// Spanish (Español). Only text lives here; links, numbers and tech names come from content.js.
// Lists must keep the same order and length as in content.js.

const es = {
    profile: {
        role: 'Ingeniero de IA y desarrollador backend en Python',
        location: 'Pune, India',
    },

    navLinks: [
        { label: 'Inicio' },
        { label: 'Especialidad' },
        { label: 'Proyectos' },
        { label: 'Experiencia' },
        { label: 'Contacto' },
    ],

    hero: {
        badge: 'Ingeniero de IA | Machine Learning | Backend en Python',
        headline: 'Construyo sistemas de IA y backends en Python que funcionan en producción.',
        sub: 'Trabajo en aplicaciones con LLM, sistemas de recomendación y APIs REST, y los llevo de principio a fin con pruebas automatizadas, CI/CD y monitorización. Cinco de ellos están en línea y puedes probarlos más abajo.',
        facts: [
            { label: 'Busco', value: 'Puestos de AI Engineer, Backend Engineer o SDE' },
            { label: 'Ubicación', value: 'Pune, India · IST (UTC+5:30)' },
            { label: 'Disponible para', value: 'Reubicarme en cualquier país de Europa, o trabajo en remoto' },
            { label: 'Incorporación', value: 'En menos de 1 mes' },
        ],
        stats: [
            { label: 'Aplicaciones en producción' },
            { label: 'Pruebas automatizadas escritas' },
            { label: 'Ingeniería Informática' },
        ],
    },

    impact: {
        title: 'Resultados en cifras',
        items: [
            { title: 'Recall@20 frente a la referencia', text: 'Mi recomendador de películas frente a la referencia por popularidad en MovieLens' },
            { title: 'Tiempo de respuesta p95', text: 'Recomendaciones sin caché; 1,3 ms con caché en Redis' },
            { title: 'Menos memoria del modelo', text: 'IndiaTranslate con cuantización a 8 bits, carga diferida y caché LRU' },
        ],
    },

    stack: {
        title: 'Mi stack técnico',
        lede: 'Las herramientas y prácticas que uso para llevar un servicio de IA desde el primer endpoint hasta producción.',
        cards: [
            {
                title: 'Backend y microservicios',
                text: 'APIs REST con FastAPI, Django REST Framework y Flask, con tareas en segundo plano, caché, límite de peticiones y degradación controlada.',
            },
            {
                title: 'Integración de sistemas y DevOps',
                text: 'Docker y Docker Compose, CI con GitHub Actions y pruebas de regresión, métricas con Prometheus y despliegues en Vercel, Render y Neon.',
            },
            {
                title: 'Aplicaciones web full stack',
                text: 'Frontends en Next.js y TypeScript con Tailwind, sobre PostgreSQL y Redis.',
            },
        ],
        highlight: {
            title: 'Diseñados para seguir funcionando cuando algo falla',
            text: 'Cada servicio tiene caché, límite de peticiones, observabilidad y pruebas antes de llegar a producción.',
            points: [
                'Caché, límite de peticiones y degradación controlada',
                'Tareas en segundo plano cancelables con progreso en tiempo real',
                'Pruebas unitarias, de integración y de regresión en CI',
            ],
            cta: { label: 'Ver la arquitectura' },
        },
    },

    services: {
        title: 'Lo que puedo aportar a tu equipo',
        items: [
            {
                title: 'APIs e ingeniería backend',
                text: 'APIs REST y servicios bien documentados, como el pipeline de 8 endpoints en Django REST detrás de ScholarPulse.',
            },
            {
                title: 'Integración de IA y datos',
                text: 'Funciones con LLM (Ollama, Groq y Gemini), búsqueda semántica, sistemas multiagente y modelos de recomendación.',
            },
            {
                title: 'UI/UX y frontend',
                text: 'Interfaces rápidas y accesibles en Next.js y TypeScript que hacen fácil de usar lo que produce la IA.',
            },
            {
                title: 'Escalado del stack y del código',
                text: 'Caché, Redis Streams y cuantización de modelos para que los sistemas sigan siendo rápidos en servidores pequeños.',
            },
            {
                title: 'Pruebas automatizadas y QA',
                text: 'Más de 950 pruebas automatizadas entre todos los proyectos (pytest, Vitest y pruebas de navegador), con CI que detecta regresiones en el código y en la calidad del modelo.',
            },
        ],
    },

    projects: {
        title: 'Proyectos que puedes probar',
        items: [
            {
                id: 'movie-recommendation',
                category: 'Servicio de recomendación (ML)',
                name: 'Servicio de recomendación de películas',
                summary:
                    'Un recomendador en dos etapas sobre 62.423 títulos de MovieLens que alcanza 2,3 veces el Recall@20 de la referencia por popularidad. FastAPI sirve los resultados con un p95 de 4,6 ms (1,3 ms con caché en Redis), con búsqueda, filtros por género y un tráiler para cada película. Cubierto por 114 pruebas.',
                demoNote: 'Está alojado en un servidor que se suspende cuando no hay actividad, así que la primera carga puede tardar alrededor de un minuto.',
            },
            {
                id: 'scholarpulse',
                category: 'IA full stack',
                summary:
                    'Convierte una pregunta de investigación en una revisión bibliográfica con citas a partir de artículos de arXiv, sin IA en la nube. Un pipeline de 4 etapas se ejecuta como tareas en segundo plano detrás de 8 endpoints de Django REST, usa modelos locales de Ollama con TF-IDF como respaldo y está cubierto por 188 pruebas automatizadas.',
            },
            {
                id: 'haq',
                category: 'Agente fintech',
                summary:
                    'Ayuda a personas en la India a recuperar dinero de pagos UPI fallidos y de reembolsos que se retrasan. Un agente con salvaguardas lee un mensaje, un PDF o una foto, descarta cualquier dato que el texto no respalde, aplica la norma oficial y prepara la reclamación. Su precisión se mide con mensajes que no ha visto antes, y lo cubren 257 pruebas.',
                demoNote: 'Está alojado en un servidor que se suspende cuando no hay actividad, así que la primera carga puede tardar alrededor de un minuto. Pulsa «See it with demo payments» para verlo con un caso de ejemplo.',
            },
            {
                id: 'newsflash-x',
                category: 'Plataforma de noticias con IA',
                summary:
                    'Agrupa la cobertura de cada noticia en distintos medios y la analiza con IA: resumen, tono, nivel de clickbait y el otro punto de vista, en una sola llamada al LLM. La conmutación de Groq a Gemini y una caché de tres niveles mantienen cada petición por debajo de 8 segundos.',
            },
            {
                id: 'indiatranslate',
                category: 'Aprendizaje de idiomas y PLN',
                summary:
                    'Enseña 13 idiomas de la India con lecciones breves en forma de juego y traduce entre ellos con NLLB-200 y MarianMT a través de una API REST con FastAPI. La cuantización a 8 bits, la carga diferida y la caché LRU reducen la memoria del modelo en torno a un 50 %.',
                demoNote: 'Está alojado en un servidor pequeño que se suspende cuando no hay actividad, así que la primera carga puede tardar alrededor de un minuto. Las lecciones funcionan completas; la traducción de texto libre necesita un servidor mayor.',
            },
            {
                id: 'ai-coding-agent',
                category: 'Sistema multiagente',
                name: 'Agente de programación con IA',
                summary:
                    'Agentes especializados de CrewAI sobre Gemini que planifican, escriben, depuran y revisan código para cualquier tarea de programación que describas.',
            },
        ],
    },

    experience: [
        {
            role: 'Mentor académico de Informática',
            place: 'Pune, India',
            period: 'ago. 2025 – actualidad',
            points: [
                'Formo a estudiantes de B.Tech en Informática en fundamentos de Python y C++ y en resolución de problemas',
                'Guío a equipos de estudiantes que crean proyectos con LLM e IA, y reviso su código',
            ],
        },
        { role: 'M.Tech (máster) en Ingeniería Informática', place: 'Calcuta, India' },
        { role: 'B.Tech (grado) en Ingeniería Eléctrica', place: 'Calcuta, India' },
    ],

    workEthic: {
        title: 'Ingeniería clara y fiable',
        lede: 'Escribir buen código es solo la mitad del trabajo. La otra mitad es que la siguiente persona pueda entenderlo, ejecutarlo y confiar en él.',
        pillars: [
            { title: 'Documentación técnica clara y flujo de trabajo ordenado con Git', text: 'READMEs, documentación de la API y pull requests pequeñas y revisadas, con un historial de commits que se entiende.' },
            { title: 'Depuración rápida y fiable, y despliegue a producción', text: 'Reproducir, aislar, corregir, añadir una prueba y desplegar a través del pipeline de CI.' },
            { title: 'Mejora continua mediante revisiones de código y mentoría', text: 'Revisar el código de mis estudiantes en Kalvium mantiene alto mi propio nivel.' },
        ],
        cta: 'Escríbeme',
    },

    ui: {
        metaDescription:
            'Ingeniero de IA y desarrollador backend en Python: aplicaciones con LLM, pipelines de PLN, sistemas de recomendación y APIs REST, desplegados de principio a fin con pruebas y CI/CD.',
        skipToContent: 'Saltar al contenido',
        backToTop: 'volver arriba',
        contactMe: 'Contactar',
        navPrimary: 'Navegación principal',
        navMobile: 'Menú',
        openMenu: 'Abrir menú',
        closeMenu: 'Cerrar menú',
        language: 'Idioma',
        greeting: 'Hola, soy',
        greetingSuffix: '.',
        viewProjects: 'Ver proyectos',
        downloadCv: 'Descargar CV',
        cvLanguageNote: 'en inglés',
        focusLabel: 'Especialidad',
        focusValue: 'IA + backend en Python',
        openToWork: 'Buscando empleo',
        keyFacts: 'Datos clave',
        portraitOf: 'Retrato de',
        newTab: '(se abre en una pestaña nueva)',
        kickers: { stack: 'Stack técnico', services: 'Especialidad', projects: 'Proyectos destacados', howIWork: 'Cómo trabajo' },
        tools: 'Herramientas',
        viewDetails: 'Ver detalles',
        allRepos: 'Todos los repositorios',
        live: 'En línea',
        status: { checking: 'En línea', waking: 'Arrancando…', ready: 'Disponible', down: 'No responde' },
        liveDemo: 'Ver demo',
        githubRepo: 'Repositorio en GitHub',
        privateRepo: 'Repositorio privado',
        screenshotOf: 'Captura de pantalla de',
        techStack: 'Tecnologías',
        timelineTitle: 'Experiencia y formación',
        basedIn: 'Desde',
        mailSubject: 'Hola, Hrituparno',
        footerTagline: 'Creo backends fiables y aplicaciones web inteligentes.',
        navigate: 'Navegación',
        getInTouch: 'Contacto',
        copyEmail: 'Copiar dirección de correo',
        emailCopied: 'Dirección de correo copiada',
        rights: 'Todos los derechos reservados.',
        privacy: 'Sin cookies ni seguimiento. Hecho con Next.js y Tailwind CSS.',
        caseStudy: {
            read: 'Leer el caso práctico',
            allProjects: 'Todos los proyectos',
            role: 'Mi papel',
            atAGlance: 'De un vistazo',
            problem: 'El problema',
            how: 'Cómo funciona',
            decisions: 'Decisiones clave',
            why: 'Por qué',
            tradeoff: 'Contrapartida',
            results: 'Resultados',
            caveat: 'Conviene saber',
            next: 'Lo que haría después',
            previous: 'Caso anterior',
            nextStudy: 'Caso siguiente',
            source: 'Las cifras proceden del README y de la evaluación del propio proyecto.',
            readSource: 'Leer el README completo',
        },
        notFound: {
            pageTitle: 'Página no encontrada',
            title: 'Esta página no existe',
            text: 'Puede que el enlace sea antiguo. Ahora todo está en una sola página: proyectos, experiencia y datos de contacto.',
            cta: 'Ir al portfolio',
        },
    },
};

export default es;
