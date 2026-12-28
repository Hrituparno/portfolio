// Spanish case studies. Same keys and list lengths as case-studies.js.

const es = {
    'movie-recommendation': {
        tagline: 'Recomendaciones personalizadas entre 62.423 películas, servidas en milisegundos y actualizadas a medida que la gente puntúa.',
        role: 'Proyecto individual: diseño, modelado, evaluación y despliegue',
        glance: [
            { value: '2,3x', label: 'Recall@20 frente a la referencia por popularidad' },
            { value: '4,6 ms', label: 'respuesta p95 sin caché (1,3 ms con caché)' },
            { value: '0 %', label: 'películas seguidas de la misma saga (0,88 % sin la regla)' },
            { value: '114', label: 'pruebas automatizadas, ejecutadas con dos sistemas de almacenamiento' },
        ],
        problem: [
            'Mi primer proyecto en GitHub era un notebook: búsqueda TF-IDF por título y «a quien le gustó esto también le gustó» para una sola película. No podía atender a usuarios reales, aprender de sus puntuaciones ni demostrar si sus sugerencias eran buenas.',
            'Lo reconstruí como un servicio que responde en milisegundos, actualiza el perfil de cada persona a medida que puntúa y se evalúa con una evaluación offline en lugar de a ojo.',
        ],
        flow: [
            { label: 'Petición', detail: 'En caché por usuario y versión de perfil. Una nueva puntuación invalida la caché.' },
            { label: 'Candidatos', detail: 'Tres recuperadores combinados (coocurrencia, ALS, embeddings de contenido) dan 100 candidatos en unos 2 ms.' },
            { label: 'Ranking', detail: 'Similitud, novedad, fiabilidad de la puntuación y afinidad de género; después, reordenación por diversidad y reglas de saga.' },
            { label: 'Respuesta', detail: 'Una lista personalizada o, si se agota el tiempo, las tendencias en caché. Nunca un error.' },
            { label: 'Eventos', detail: 'Las puntuaciones pasan por Redis Streams a un worker que actualiza el perfil exactamente una vez.' },
        ],
        decisions: [
            {
                title: 'Dos etapas con un mismo presupuesto de tiempo',
                why: 'La recuperación abarata el ranking y, con un presupuesto compartido, una petición lenta recurre a las tendencias en lugar de fallar.',
                tradeoff: 'La lista de respaldo es menos personal. Nunca se guarda en caché, así que la siguiente petición lo vuelve a intentar.',
            },
            {
                title: 'Combinar tres recuperadores en vez de confiar en un solo modelo',
                why: 'Los candidatos combinados alcanzaron un Recall@20 de 0,198, frente a 0,174 con ALS solo.',
                tradeoff: 'Más pesos que ajustar. Un ajustador con particiones temporales anidadas los elige, y la CI lo ejecuta en cada push.',
            },
            {
                title: 'Reglas de diversidad por encima de la precisión pura',
                why: 'Ninguna lista muestra dos películas de la misma saga seguidas, algo que ocurría en el 0,88 % de los pares sin la regla.',
                tradeoff: 'El NDCG@10 baja de 0,085 a 0,081. Un ranker aprendido es el plan para recuperarlo.',
            },
            {
                title: 'Cada evento se acepta una sola vez',
                why: 'Una puntuación reenviada no debe contar dos veces. Cada id de evento se acepta una vez y el worker ignora las reentregas.',
                tradeoff: 'Claves extra en Redis por cada evento.',
            },
        ],
        results: [
            'Recall@20 de 0,1974 frente a 0,0845 de la referencia por popularidad, en MovieLens, reservando por fecha las cinco últimas puntuaciones de cada usuario.',
            'El ajuste mejoró un 6,9 % el Recall@20 del pipeline servido, medido en una partición de prueba que el ajustador nunca vio.',
            'p95 de 4,64 ms sin caché y 1,27 ms con caché, medido por HTTP contra una API, un worker y Redis locales.',
            'Las 114 pruebas ejecutan cada prueba de la API contra el almacenamiento en memoria y contra Redis, incluido un fallo de Redis a mitad de la ejecución.',
        ],
        caveat: 'Las puntuaciones son de MovieLens latest-small con una partición temporal, así que no se pueden comparar con otras particiones. La latencia procede de un benchmark local; la demo en línea corre en un servidor mucho más pequeño.',
        next: [
            'Un ranker aprendido (LightGBM con las mismas variables) para cerrar la brecha de NDCG',
            'Reconstruir las estadísticas de películas con regularidad a partir de las puntuaciones registradas, no solo al desplegar',
            'Particionar el flujo de eventos por usuario para ejecutar varios workers con seguridad',
            'Un modelo de embeddings de frases para comparar argumentos cuando haya memoria suficiente',
        ],
    },

    scholarpulse: {
        tagline: 'Convierte una pregunta de investigación en una revisión bibliográfica con citas a partir de arXiv, sin enviar nada a una IA en la nube.',
        role: 'Proyecto individual: API, pipeline de investigación, aplicación web y despliegue',
        glance: [
            { value: '4', label: 'etapas del pipeline, ejecutadas como tareas en segundo plano cancelables' },
            { value: '8', label: 'endpoints REST con Django REST Framework' },
            { value: '188', label: 'pruebas automatizadas (164 de pytest, 24 de Vitest)' },
            { value: '512 MB', label: 'de servidor le bastan con el motor de PLN integrado' },
        ],
        problem: [
            'Una revisión bibliográfica empieza con horas de búsqueda, lectura rápida de resúmenes y copia de hallazgos en una tabla. Los chatbots generales lo aceleran, pero se inventan citas.',
            'ScholarPulse encuentra los artículos, extrae de cada resumen el objetivo, el método, los resultados y las limitaciones, y redacta una respuesta breve en la que cada hallazgo enlaza con su artículo.',
        ],
        flow: [
            { label: 'Pregunta', detail: 'La aplicación Next.js la envía a la API de Django, que lanza una tarea en segundo plano.' },
            { label: 'Búsqueda', detail: 'Las frases clave de la pregunta se convierten en una consulta a arXiv, con filtro opcional por año.' },
            { label: 'Extracción', detail: 'Unas frases señal eligen las oraciones que expresan el objetivo, el método, los resultados y las limitaciones de cada artículo.' },
            { label: 'Propuestas', detail: 'Un modelo local a través de Ollama sugiere líneas de investigación, o lo hace el motor de PLN integrado.' },
            { label: 'Informe', detail: 'Una respuesta con citas numeradas, guardada en PostgreSQL con su propio enlace.' },
        ],
        decisions: [
            {
                title: 'Extraer los hechos y generar solo la síntesis',
                why: 'Los campos de cada artículo son frases copiadas de su propio resumen, así que la parte más citable del resultado no puede inventarse.',
                tradeoff: 'Los hallazgos extraídos se leen con menos fluidez que los generados.',
            },
            {
                title: 'IA local, con un respaldo que no necesita modelo',
                why: 'Un modelo que corre con Ollama mantiene privadas las preguntas y no necesita claves de API. TF-IDF y scikit-learn mantienen la aplicación útil donde no cabe ningún modelo.',
                tradeoff: 'Un modelo local tarda de 1 a 3 minutos por búsqueda en CPU, así que la demo en línea usa el motor integrado.',
            },
            {
                title: 'Tareas en segundo plano con consulta de progreso',
                why: 'Un modelo local puede tardar más de lo que debería esperar una petición HTTP. Las tareas informan del progreso real, se pueden detener y quedan marcadas como interrumpidas si el servidor se reinicia.',
                tradeoff: 'El worker corre dentro del proceso de la API. Una cola de tareas dedicada está en la hoja de ruta.',
            },
            {
                title: 'Pensado para servidores pequeños que se suspenden',
                why: 'PostgreSQL mediante DATABASE_URL sobrevive a los borrados de disco, y la interfaz explica un primer arranque lento en lugar de fallar.',
                tradeoff: 'La primera búsqueda tras un rato de inactividad puede tardar alrededor de un minuto.',
            },
        ],
        results: [
            'Las 188 pruebas se ejecutan sin red, con el modelo local, arXiv y Semantic Scholar simulados, sobre SQLite y PostgreSQL 16.',
            'CI en cada push: ruff, ESLint, TypeScript estricto, comprobaciones de despliegue y migraciones de Django, pruebas con Python 3.11 y 3.12 y una build de producción.',
            'Pruebas de navegador de principio a fin de todo el recorrido: búsqueda, progreso en directo, respuesta con citas, preguntas de seguimiento, tabla comparativa, exportaciones y vista en móvil.',
            'Las referencias se exportan en BibTeX o RIS para Overleaf, Zotero y Mendeley, y la tabla comparativa en CSV.',
        ],
        caveat: 'El código fuente es privado. Los equipos de selección y entrevistadores pueden pedir una demostración guiada o acceso al código.',
        next: [
            'Mostrar la salida del modelo local token a token',
            'Una cola de tareas dedicada para varios workers',
            'Inicio de sesión, para que cada usuario tenga una biblioteca privada',
            'Más fuentes (Semantic Scholar, PubMed) y lectura del texto completo en PDF',
        ],
    },

    haq: {
        tagline: 'Un agente que encuentra el dinero que se le debe a la gente tras pagos UPI fallidos y reembolsos tardíos, y prepara la reclamación.',
        role: 'Proyecto individual: producto, diseño del agente, evaluación y aplicación web',
        glance: [
            { value: '93 %', label: 'de mensajes no vistos entendidos (56 de 60)' },
            { value: '0', label: 'reclamaciones falsas, en 29 mensajes de prueba y 438 alertas bancarias escritas por otros' },
            { value: '9 / 10', label: 'mensajes fraudulentos detectados' },
            { value: '2', label: 'escrituras que lee: inglés e hindi (devanagari)' },
        ],
        problem: [
            'Cuando falla un pago UPI, una norma del RBI establece que el dinero debe devolverse en un día si era una transferencia a una persona, o en cinco si era a un comercio. A partir de ahí, el banco debe ₹100 por día.',
            'Casi nadie lo reclama: la norma es poco conocida, el plazo es fácil de pasar y la reclamación es tediosa de redactar. Haq lee el mensaje o documento que la persona ya tiene, averigua quién le debe qué y prepara la reclamación. La persona confirma los datos y la envía ella misma.',
        ],
        flow: [
            { label: 'Control de seguridad', detail: 'Primero se detienen los fraudes y los textos que intentan dar órdenes al agente.' },
            { label: 'Lectura', detail: 'Un lector de patrones integrado, o un modelo local con Ollama, lee el mensaje, el PDF o la foto.' },
            { label: 'Verificación', detail: 'Se descarta cualquier importe, fecha o nombre que el mensaje no respalde.' },
            { label: 'Aplicar la norma', detail: 'La norma oficial del RBI y el plazo se calculan con código convencional.' },
            { label: 'Abrir el caso', detail: 'El caso sigue el plazo y prepara la reclamación para que el usuario la revise y la envíe.' },
        ],
        decisions: [
            {
                title: 'Una salvaguarda que el planificador no puede saltarse',
                why: 'Un planificador elige cada paso, pero una salvaguarda solo permite una herramienta cuando se cumplen sus condiciones. Ningún camino se salta el control de seguridad ni abre un caso sin importe.',
                tradeoff: 'Menos flexible que un agente sin límites, que es justo lo que se busca cuando hay dinero en juego.',
            },
            {
                title: 'Los datos tienen que estar en el mensaje',
                why: 'Los importes, fechas, nombres y referencias que el texto no respalda se descartan antes de decidir nada.',
                tradeoff: 'Algunos datos ciertos se descartan, así que se pide al usuario que los confirme.',
            },
            {
                title: 'Dinero y fechas con código convencional',
                why: 'El modelo nunca calcula ni redacta la carta. Las normas viven en código probado que se puede leer y comprobar.',
                tradeoff: 'Cada norma nueva hay que escribirla a mano.',
            },
            {
                title: 'Preguntar en lugar de adivinar',
                why: 'Tres rondas añadiendo patrones apenas movieron la precisión. Hacer una pregunta cuando hay dudas, ignorar las líneas de ayuda que los bancos añaden a las alertas y leer hindi la llevaron del 70 % al 93 %.',
                tradeoff: 'Los mensajes confusos generan más preguntas.',
            },
        ],
        results: [
            'Cuatro rondas de evaluación, cada una con un conjunto nuevo no visto: 78 %, 78 %, 70 % y, después, 93 % de mensajes entendidos.',
            'En el último conjunto: importe correcto 25 de 31 veces, fecha correcta 28 de 31 y plazo de reembolso correcto 9 de 10.',
            'En 438 alertas bancarias corrientes escritas por otros: ninguna reclamación falsa, y las preguntas innecesarias bajaron de 37 a 5.',
            'Mensajes difíciles como «1.5 lakh» o tres pagos en un SMS: 45 de 48 terminan resueltos, con una pregunta o indicando a quién acudir (antes, 9).',
        ],
        caveat: 'La misma persona escribió los mensajes de prueba y el lector, así que la precisión con mensajes reales probablemente sea menor. Todas las puntuaciones son del lector integrado; el lector con modelo de lenguaje es compatible, pero aún no se ha evaluado.',
        next: [
            'Evaluar el lector con modelo de lenguaje junto al integrado',
            'Evaluar con mensajes reales y consentidos en lugar de conjuntos sintéticos',
            'Cuentas de usuario, para que un caso acompañe a la persona en todos sus dispositivos',
            'Recordatorios de plazos que lleguen al usuario sin abrir la aplicación',
        ],
    },

    'newsflash-x': {
        tagline: 'Un lector de noticias internacional que agrupa cada historia entre medios, compara cómo la cubren y verifica sus cifras.',
        role: 'Proyecto individual: backend, agrupación y análisis, aplicación web y pruebas',
        glance: [
            { value: '42', label: 'feeds de 12 medios, más búsqueda mundial con GDELT' },
            { value: '8 s', label: 'de presupuesto máximo por petición en funciones serverless' },
            { value: '30 ms', label: 'para agrupar 150 noticias en acontecimientos (11 ms en caliente)' },
            { value: '391', label: 'pruebas: 364 de pytest, 7 de Node y 20 de navegador' },
        ],
        problem: [
            'La mayoría de las aplicaciones de noticias muestran el enfoque de un solo medio y dejan la comparación al lector. NewsFlash X agrupa cada acontecimiento entre medios, resalta las palabras que solo eligió un medio, señala las cifras que no coinciden y explica el tono de la noticia y el contexto que falta.',
            'Tenía que funcionar sin ninguna clave de API y responder en menos de 8 segundos en funciones serverless, sin workers en segundo plano.',
        ],
        flow: [
            { label: 'Obtención', detail: 'Feeds RSS de los medios en paralelo: 3 s por feed y 6 s por página. Los feeds lentos se omiten.' },
            { label: 'Agrupación', detail: 'Cada noticia se convierte en una firma de palabras y nombres, y se agrupa en acontecimientos con star clustering.' },
            { label: 'Comparación', detail: 'Unas reglas cotejan muertes, detenciones y otras cifras entre medios, y señalan palabras cargadas.' },
            { label: 'Análisis', detail: 'Una sola llamada al LLM devuelve resumen, tono, la otra versión y el contexto que falta; si no, lo hace un motor extractivo.' },
            { label: 'Caché', detail: 'La CDN, la memoria del servidor y el navegador guardan resultados, así que repetir visitas casi no cuesta nada.' },
        ],
        decisions: [
            {
                title: 'Feeds de los medios en lugar de una API de noticias',
                why: 'El plan gratuito de la API de noticias solo sirve para desarrollo y retrasa los artículos 24 horas. Los feeds de los medios son en tiempo real.',
                tradeoff: 'Cada feed tiene sus rarezas, desde fechas RDF hasta fotos escondidas en HTML. Cada una tiene su arreglo y su prueba.',
            },
            {
                title: 'Reglas para las cifras, no IA',
                why: 'La verificación de cifras existe para detectar números que no coinciden, y los modelos de lenguaje se inventan números. Cada cifra mostrada se copia de un medio.',
                tradeoff: 'Reglas de extracción escritas a mano, con pruebas para trampas como años, edades o «diesel».',
            },
            {
                title: 'Nombres ponderados según lo raros que son',
                why: 'Solo con nombres famosos se fusionaban acontecimientos distintos. Exigir una palabra de acontecimiento compartida y ponderar los nombres por rareza lo resolvió, ajustado con 18 pares difíciles de titulares reales.',
                tradeoff: 'Los umbrales se ajustan a mano. El siguiente paso es aprenderlos a partir de pares etiquetados.',
            },
            {
                title: 'Todas las funciones van sin clave',
                why: 'Las cuotas, los modelos retirados y las claves que faltan son cuestión de cuándo, no de si pasará. Un motor extractivo toma el relevo, claramente indicado.',
                tradeoff: 'Sin modelo, los resúmenes citan el artículo en lugar de parafrasearlo.',
            },
        ],
        results: [
            '364 pruebas de pytest (19 contra un PostgreSQL real), 7 de Node y 20 de navegador con comprobaciones de accesibilidad axe en modo claro y oscuro, todas sin red.',
            'Una comprobación en directo se ejecuta cada 6 horas con las noticias del día. Existe porque una vez «RBI» coincidía con «Serbia» mientras todas las pruebas unitarias pasaban.',
            'Las ejecuciones de funciones por página vista bajaron de unas 11 a 1 al servir los archivos estáticos desde la CDN.',
            'La búsqueda semántica ejecuta un modelo de 23 MB en el navegador del lector, así que las preguntas nunca salen del dispositivo.',
        ],
        caveat: 'Los titulares y resúmenes pertenecen a sus medios; NewsFlash X los muestra tal como aparecen en sus feeds y enlaza al original.',
        next: [
            'Llevar las cachés y los límites de peticiones a un almacén compartido cuando crezca el tráfico',
            'Actualizar los feeds de forma programada en lugar de bajo demanda',
            'Aprender los umbrales de agrupación a partir de pares etiquetados',
            'Usar también los embeddings del dispositivo para agrupar',
        ],
    },
};

export default es;
