window.YATAWEK_CERTIFICATIONS = {
    core: [
        {
            code: 'PL-300',
            name: 'Power BI Data Analyst',
            fullName: 'Microsoft Certified: Power BI Data Analyst Associate',
            img: 'assets/certifications/PL-300.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/6E7A8902C786FDB7?sharingId=8D2418C617903A09'
        },
        {
            code: 'DP-600',
            name: 'Fabric Analytics Engineer',
            fullName: 'Microsoft Certified: Fabric Analytics Engineer Associate',
            img: 'assets/certifications/DP-600.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/24119A25F29D9096?sharingId=8D2418C617903A09'
        },
        {
            code: 'DP-700',
            name: 'Fabric Data Engineer',
            fullName: 'Microsoft Certified: Fabric Data Engineer Associate',
            img: 'assets/certifications/DP-700.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/F78E2E7D994314F1?sharingId=8D2418C617903A09'
        },
        {
            code: 'DP-800',
            name: 'SQL AI Developer',
            fullName: 'Microsoft Certified: SQL AI Developer Associate',
            img: 'assets/certifications/DP-800.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/F99E12AAD6EB3580?sharingId=8D2418C617903A09'
        },
        {
            code: 'AI-103',
            name: 'Azure AI Apps & Agents',
            fullName: 'Microsoft Certified: Azure AI Apps and Agents Developer Associate',
            img: 'assets/certifications/AI-103.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/EF7ECD79E8C4F887?sharingId=8D2418C617903A09'
        },
        {
            code: 'CCDV-F',
            name: 'Claude Developer',
            fullName: 'Claude Certified Developer — Foundations (Anthropic · Credly)',
            img: 'assets/certifications/ccdv-f_badge.png',
            url: 'https://www.credly.com/badges/07fb7f86-b391-4d1c-86cb-397a50e75157/public_url'
        }
    ],
    fundamentals: [
        {
            code: 'AZ-900',
            name: 'Azure Fundamentals',
            fullName: 'Microsoft Certified: Azure Fundamentals',
            img: 'assets/certifications/AZ-900.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/96BA863A08E6EE64?sharingId=8D2418C617903A09'
        },
        {
            code: 'DP-900',
            name: 'Azure Data Fundamentals',
            fullName: 'Microsoft Certified: Azure Data Fundamentals',
            img: 'assets/certifications/DP-900.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/B3DE5920D32A7D80?sharingId=8D2418C617903A09'
        },
        {
            code: 'AI-900',
            name: 'Azure AI Fundamentals',
            fullName: 'Microsoft Certified: Azure AI Fundamentals',
            img: 'assets/certifications/AI-900.png',
            url: 'https://learn.microsoft.com/api/credentials/share/en-gb/floresdelOlmo-5711/9846BD726DC69012?sharingId=8D2418C617903A09'
        }
    ]
};

window.YATAWEK_PROJECTS = [
    {
        id: 'enterprise-sop-copilot',
        featured: true,
        demoType: 'interactive',
        repoReady: true,
        repoUrl: 'https://github.com/floresdelolmo-ai/enterprise-sop-copilot',
        videoUrl: 'video.html?file=assets/img/demo_sop.mp4&title=Enterprise SOP Copilot',
        date: { es: 'DIC 2026', en: 'DEC 2026' },
        category: { es: 'RAG · LLMOPS', en: 'RAG · LLMOPS' },
        title: { es: 'Enterprise SOP Copilot', en: 'Enterprise SOP Copilot' },
        impact: {
            es: 'Plataforma end-to-end de RAG gobernado y observabilidad LLMOps en Microsoft Fabric (Direct Lake + Gemini). Evalúa 15 escenarios reales con 11 aprobadas (73,33 %), 4 interceptadas con 0 tokens (2 Prompt Injection + 2 fuera de dominio) y 675 ms de latencia media global.',
            en: 'End-to-end governed RAG & LLMOps observability platform on Microsoft Fabric (Direct Lake + Gemini). Validated across 15 scenarios with 11 approved (73.33%), 4 intercepted at 0 LLM tokens (2 Prompt Injection + 2 out-of-domain), and 675 ms overall average latency.'
        },
        badges: ['FABRIC', 'ONELAKE', 'DELTA', 'PYSPARK', 'DATA PIPELINE', 'DIRECT LAKE', 'GEMINI', 'POWER BI'],
        logos: [
            { title: 'Microsoft Fabric', src: 'assets/logos/microsoft_fabric.png', alt: 'Fabric' },
            { title: 'Python / PySpark', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg', alt: 'Python' },
            { title: 'Google Gemini AI', src: 'assets/logos/Google_Gemini.png', alt: 'Google Gemini' },
            { title: 'Power BI Service (Direct Lake)', src: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', alt: 'Power BI' },
            { title: 'GitHub', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg', alt: 'GitHub', invertDark: true }
        ],
        problem: {
            es: 'Desplegar LLMs sobre normativa corporativa interna (IT, RRHH, Ciberseguridad, Finanzas y Gobernanza de Datos) conlleva dos riesgos críticos en producción: alucinaciones cuando el usuario pregunta fuera de dominio y ataques de Prompt Injection orientados a exfiltrar datos confidenciales o disparar el consumo de tokens.',
            en: 'Deploying LLMs over internal SOP documentation (IT, HR, Cybersecurity, Finance, and Data Governance) carries two production risks: hallucinations on out-of-domain questions and Prompt Injection attacks targeting confidential data or token exhaustion.'
        },
        architecture: `[Bronze: 6 SOPs Corporativos]
      │
      ▼  (pl_orchestrate_sop_rag: 00_Setup → 01_Silver → 02_Gold)
[Silver: fact_document_chunks (Delta · 14 fragmentos + embeddings all-MiniLM-L6-v2)]
      │
[User Query] ──► [1. Guardrail Regex (<1 ms)] ──(INJECTION / PII)──► BLOCKED_INJECTION (0 tokens)
                        │ (PASS)
                        ▼
                 [2. TF-IDF + Similitud Coseno (≥0.05)] ──(<0.05)──► REJECTED_LOW_CONFIDENCE (0 tokens)
                        │ (PASS)
                        ▼
                 [3. Gemini Inference: gemini-3.1-flash-lite + Grounding estricto]
                        │
                        ▼
                 [Gold: fact_rag_telemetry (Delta)] ──► [Direct Lake: SM_SOP_RAG_Observability] ──► [Power BI]`,
        decisions: {
            es: [
                'Recuperación v1.0 con TF-IDF + stop words en español en memoria (`SIM_THRESHOLD = 0.05`) dejando los embeddings densos (`all-MiniLM-L6-v2`) persistidos en Silver: evita recargar PyTorch o pagar una Vector DB externa en un corpus acotado de 14 fragmentos.',
                'Doble barrera FinOps previa al LLM: 4/15 consultas (2 inyecciones + 2 fuera de dominio) se interceptan en <5 ms con 0 tokens consumidos y trazabilidad completa en Delta.',
                'Diseño Direct Lake limpio: ante las restricciones del editor web de Direct Lake (sin columnas calculadas), toda la normalización se empujó aguas arriba a PySpark dejando el modelo semántico solo con medidas DAX explícitas.',
                'Orquestación completa en Fabric Data Pipeline (00 → 01 → 02) habilitando `_inlineInstallationEnabled` y reintentos para gestionar la concurrencia de sesiones Spark en capacidad Trial.'
            ],
            en: [
                'v1.0 retrieval uses in-memory TF-IDF with Spanish stop words (`SIM_THRESHOLD = 0.05`) while keeping dense `all-MiniLM-L6-v2` embeddings persisted in Silver—avoiding PyTorch reload overhead or an external Vector DB for a 14-chunk corpus.',
                'Dual FinOps pre-LLM gate intercepts 4/15 queries (2 injections + 2 out-of-domain) in <5 ms at 0 LLM tokens with full Delta auditability.',
                'Direct Lake-first modeling: because web Direct Lake models disallow calculated columns, all normalization was pushed upstream to PySpark, leaving only explicit DAX measures in the semantic model.',
                'Full Fabric Data Pipeline orchestration (00 → 01 → 02) using `_inlineInstallationEnabled` and retries to handle Spark session contention on Trial capacity.'
            ]
        }
    },
    {
        id: 'bi-code-copilot',
        featured: false,
        demoType: 'video',
        repoReady: true,
        repoUrl: 'https://github.com/floresdelolmo-ai/bi-code-copilot',
        videoUrl: 'video.html?file=assets/img/demo_copilot.mp4&title=BI-Code Copilot',
        date: { es: 'OCT 2026', en: 'OCT 2026' },
        category: { es: 'AUTOMATIZACIÓN BI', en: 'BI AUTOMATION' },
        title: { es: 'BI-Code Copilot', en: 'BI-Code Copilot' },
        impact: {
            es: 'Audita, optimiza y documenta consultas T-SQL y medidas DAX en lote con resiliencia ante fallos de API, compilando informes técnicos autocontenidos en PDF.',
            en: 'Batch-audits, optimizes, and documents T-SQL queries and DAX measures with API fallback resilience, compiling self-contained technical PDF reports.'
        },
        badges: ['PYTHON 3.13', 'GEMINI', 'SQL SERVER', 'POWER BI / DAX', 'REPORTLAB'],
        logos: [
            { title: 'Python 3.13 & ReportLab', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg', alt: 'Python' },
            { title: 'Google Gemini AI', src: 'assets/logos/Google_Gemini.png', alt: 'Google Gemini' },
            { title: 'Power BI / DAX (VertiPaq)', src: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', alt: 'Power BI' },
            { title: 'SQL Server / T-SQL', src: 'assets/logos/Microsoft_SQL_Server.png', alt: 'SQL Server' },
            { title: 'GitHub', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg', alt: 'GitHub', invertDark: true }
        ],
        problem: {
            es: 'Las revisiones manuales de código SQL y DAX en proyectos BI suelen ser lentas, inconsistentes y rara vez dejan documentación técnica actualizada sobre cuellos de botella en VertiPaq o SQL Server.',
            en: 'Manual SQL and DAX code reviews on BI projects are slow, inconsistent, and rarely produce updated documentation covering VertiPaq or SQL Server bottlenecks.'
        },
        architecture: `[Carpetas .sql / .dax]
        │
        ▼  (get_all_inputs · os.walk desacoplado)
[Orquestador Python 3.13] ──► [google-genai API + Fallback ante 503]
        │
        ├──► Diagnóstico SQL Server (Memory Grants / Índices) y VertiPaq (DAX DRY)
        ▼
[Parser Markdown → ReportLab PDF] ──► [Informe Técnico de Auditoría]`,
        decisions: {
            es: [
                'ReportLab frente a Markdown/HTML: genera un artefacto PDF autocontenido e inmutable listo para adjuntar en auditorías o compartir con negocio sin depender de renderizadores externos.',
                'Resiliencia en lote: desacoplado el escaneo de directorios (`get_all_inputs`) y añadido modo fallback ante errores 503 para no interrumpir la generación del informe completo.',
                'Confidencialidad en producción: la v1.0 opera sobre scripts de ejemplo; en entorno corporativo apuntaría a un endpoint privado sin retención de datos (Azure OpenAI / Vertex AI) o aplicaría anonimización de esquemas.',
                'Validación de paridad: las sugerencias actúan como pre-review asistido; toda refactorización se valida comprobando igualdad de KPIs y planes reales (`SET STATISTICS IO, TIME ON` / DAX Studio).'
            ],
            en: [
                'ReportLab over Markdown/HTML: produces a self-contained, immutable PDF artifact ready to attach to audit tickets or share with stakeholders without external renderers.',
                'Batch resilience: decoupled directory scanning (`get_all_inputs`) and added contingency fallback handling on 503 API spikes so batch runs complete uninterrupted.',
                'Production confidentiality: v1.0 runs on sample scripts; corporate deployments would target private zero-retention endpoints (Azure OpenAI / Vertex AI) or mask schema/table names.',
                'Parity validation: outputs serve as assisted first-pass code review; refactored T-SQL or DAX must pass exact KPI parity checks and execution-plan profiling (`SET STATISTICS IO, TIME ON` / DAX Studio).'
            ]
        }
    },
    {
        id: 'cronicas-de-la-copa',
        featured: false,
        demoType: 'video',
        repoReady: true,
        repoUrl: 'https://github.com/floresdelolmo-ai/Cronicas-de-la-Copa',
        videoUrl: 'video.html?file=assets/img/demo_worldcup.mp4&title=Crónicas de la Copa',
        date: { es: 'JUL 2026', en: 'JUL 2026' },
        category: { es: 'MCP · ANALÍTICA', en: 'MCP · ANALYTICS' },
        title: { es: 'Crónicas de la Copa', en: 'World Cup Chronicles' },
        impact: {
            es: 'Consolida 4 fuentes históricas y en vivo de la Copa del Mundo (964 partidos, 1930–2026) con tablas puente y modelo semántico en Power BI desarrollado junto a Claude vía MCP.',
            en: 'Consolidates 4 historical and live World Cup datasets (964 matches, 1930–2026) using bridge tables and a Power BI semantic model built alongside Claude via MCP.'
        },
        badges: ['POWER BI', 'CLAUDE AI', 'MCP', 'DATA MODELING'],
        logos: [
            { title: 'Power BI', src: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', alt: 'Power BI' },
            { title: 'Claude AI', src: 'assets/logos/claude-logo.svg', alt: 'Claude AI' },
            { title: 'MCP (Model Context Protocol)', src: 'assets/logos/mcp.png', alt: 'MCP', invertLight: true },
            { title: 'GitHub', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg', alt: 'GitHub', invertDark: true }
        ],
        problem: {
            es: 'El dataset histórico inicial solo cubría el 21 % de los partidos (184/964) y carecía de árbitros entre 1998 y 2010. Además, modelar partidos con equipo local/visitante sobre una única dimensión de selecciones y separar fase de grupos, eliminatorias, penaltis y xG sin contaminar métricas exigía rigor en el modelo tabular.',
            en: 'The initial dataset covered only 21% of World Cup matches (184/964) and lacked 1998–2010 referee data. Modeling home/away teams against a single team dimension while cleanly handling group vs. knockout stages, penalties, and xG availability required strict tabular modeling.'
        },
        architecture: `[4 Datasets: Kaggle + Fjelstul GitHub + Live 2026]
          │  (precedencia por entidad + 3 Bridge Tables)
          ▼
[Servidor MCP] ◄──► [Claude AI (DAX, esquema y validación en vivo)]
          │
          ▼
[Power BI Dashboard · Tema JSON + Slicer unificado]`,
        decisions: {
            es: [
                '3 tablas puente calculadas (`bridge_*`) desdoblan cada partido en 2 filas (una por equipo) para eliminar relaciones ambiguas entre partidos y la dimensión única de selecciones.',
                'Depuración real de casos límite en DAX: `TREATAS` para aislar fase de grupos frente a eliminatorias, desempate por penaltis cuando `result_type = "Penalties"` y acotación de xG exclusivamente a 2018–2022.',
                'Trade-off de MCP: conectar Claude en vivo al modelo tabular acelera iteraciones y diagnóstico de DAX, pero exige revisar cada cambio aplicado para evitar regresiones silenciosas en medidas o relaciones.',
                'Gobernanza de fuentes: criterio explícito de precedencia entre los 4 datasets y respeto a la licencia no comercial (`CC BY-NC-SA 4.0`) del origen histórico `piterfm`.'
            ],
            en: [
                '3 calculated bridge tables (`bridge_*`) unpivot each match into two team rows to eliminate ambiguous relationships against a single team dimension.',
                'Real DAX edge-case fixes: `TREATAS` to isolate group-stage standings from knockouts, penalty-shootout tiebreakers when `result_type = "Penalties"`, and scoping xG strictly to 2018–2022.',
                'MCP trade-off: live tabular access accelerates DAX debugging and iteration, but still requires manual diff review to prevent silent regressions in measures or relationships.',
                'Source governance: explicit precedence rules across the 4 datasets and compliance with the non-commercial license (`CC BY-NC-SA 4.0`) of the `piterfm` source.'
            ]
        }
    },
    {
        id: 'noc-cold-chain',
        featured: false,
        demoType: 'video',
        repoReady: true,
        repoUrl: 'https://github.com/floresdelolmo-ai/NOC-Cold-Chain-Intelligence',
        videoUrl: 'video.html?file=assets/img/demo_cold.mp4&title=NOC Cold Chain Intelligence',
        date: { es: 'JUN 2026', en: 'JUN 2026' },
        category: { es: 'REAL-TIME IOT', en: 'REAL-TIME IOT' },
        title: { es: 'NOC: Cold Chain Intelligence', en: 'NOC: Cold Chain Intelligence' },
        impact: {
            es: 'Monitoriza en tiempo casi real la cadena de frío de flotas mediante streaming IoT, ingestión por lotes (`EventDataBatch`) y analítica temporal KQL sobre Microsoft Fabric.',
            en: 'Monitors fleet cold-chain integrity in near real time using IoT streaming, batched ingestion (`EventDataBatch`), and KQL time-series analytics in Microsoft Fabric.'
        },
        badges: ['FABRIC', 'EVENTSTREAM', 'KQL', 'PYTHON IOT'],
        logos: [
            { title: 'Microsoft Fabric', src: 'assets/logos/microsoft_fabric.png', alt: 'Fabric' },
            { title: 'Python (IoT Simulator)', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg', alt: 'Python' },
            { title: 'KQL / Azure Data Explorer', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/azure/azure-original.svg', alt: 'KQL' },
            { title: 'GitHub', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg', alt: 'GitHub', invertDark: true }
        ],
        problem: {
            es: 'En logística refrigerada, detectar roturas térmicas mediante cargas batch nocturnas llega tarde: cuando el informe se actualiza, la mercancía ya se ha perdido. El reto técnico es ingerir y analizar telemetría continua de sensores en movimiento con latencia de segundos, separando incidencias reales de picos puntuales.',
            en: 'In refrigerated logistics, nightly batch reporting detects temperature excursions too late—by the time dashboards refresh, perishable cargo is already compromised. The technical challenge is ingesting and analyzing continuous telemetry from moving sensors within seconds while separating real incidents from brief spikes.'
        },
        architecture: `[Simulador IoT en Python (EventDataBatch)]
          │  (telemetría continua en lote)
          ▼
[Fabric Eventstream] ──► [Eventhouse / KQL Database]
                                  │  (ventanas ago(5m) / medias móviles)
                                  ▼
                       [Real-Time Dashboard Táctico (NOC)]`,
        decisions: {
            es: [
                'Por qué Eventhouse (KQL) frente a Lakehouse o SQL: las lecturas IoT son eventos append-only de alta frecuencia; KQL optimiza consultas por ventana temporal (`ago(5m)`) evitando el overhead de micro-escrituras en Delta o bloqueos en SQL relacional.',
                'Control de ancho de banda en ingesta: uso de `EventDataBatch` en el simulador Python para agrupar lecturas antes de enviarlas a Eventstream sin saturar la conexión.',
                'Control de ruido y falsas alertas: en entorno productivo las alertas se condicionan a persistencia temporal (media móvil o N lecturas consecutivas fuera de rango) para evitar avisos por aperturas breves de puerta.'
            ],
            en: [
                'Why Eventhouse (KQL) over Lakehouse or SQL: IoT telemetry is high-frequency append-only data; KQL excels at sliding time-window queries (`ago(5m)`) without Delta micro-write overhead or relational locking.',
                'Ingestion efficiency: implemented `EventDataBatch` in the Python IoT simulator to bundle sensor events before dispatching to Eventstream without throttling.',
                'Alert noise control: in production, alerts should require temporal persistence (moving averages or N consecutive out-of-range readings) rather than firing on brief door-opening spikes.'
            ]
        }
    },
    {
        id: 'nyc-taxi-analytics',
        featured: false,
        demoType: 'video',
        repoReady: true,
        repoUrl: 'https://github.com/floresdelolmo-ai/NYC-Taxi-Analytics',
        videoUrl: 'video.html?file=assets/img/demo_taxi.mp4&title=NYC Taxi Analytics',
        date: { es: 'MAY 2026', en: 'MAY 2026' },
        category: { es: 'LAKEHOUSE · BI', en: 'LAKEHOUSE · BI' },
        title: { es: 'NYC Taxi Analytics', en: 'NYC Taxi Analytics' },
        impact: {
            es: 'Transforma millones de viajes reales de taxi en Nueva York en un esquema estrella (grano por viaje) con arquitectura Medallion en Microsoft Fabric y PySpark.',
            en: 'Transforms millions of real New York City taxi trips into a one-row-per-trip Star Schema using Medallion architecture and PySpark in Microsoft Fabric.'
        },
        badges: ['FABRIC', 'PYSPARK', 'MEDALLION', 'STAR SCHEMA', 'POWER BI'],
        logos: [
            { title: 'Microsoft Fabric', src: 'assets/logos/microsoft_fabric.png', alt: 'Fabric' },
            { title: 'Python / PySpark', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/python/python-original.svg', alt: 'Python' },
            { title: 'Power BI', src: 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg', alt: 'Power BI' },
            { title: 'GitHub', src: 'https://raw.githubusercontent.com/devicons/devicon/master/icons/github/github-original.svg', alt: 'GitHub', invertDark: true }
        ],
        problem: {
            es: 'Analizar millones de trayectos TLC en ficheros planos con anomalías (distancias negativas, tarifas a cero y formatos inconsistentes) directamente desde Power BI penaliza rendimiento y duplica lógica de limpieza.',
            en: 'Querying millions of raw TLC trip records containing anomalies (negative distances, zero fares, inconsistent formats) directly from Power BI degrades performance and scatters cleansing logic.'
        },
        architecture: `[NYC Taxi Raw Files (TLC)]
          │
          ▼
[Bronze (Raw)] ──► [Silver (PySpark Clean / Calidad)] ──► [Gold (Star Schema · 1 fila/viaje)]
                                                                   │
                                                                   ▼
                                                      [Power BI UX Alto Contraste]`,
        decisions: {
            es: [
                'Grano explícito de un registro por viaje en la tabla de hechos respaldado por dimensiones conformadas; en producción, los registros anómalos se derivan a tabla de cuarentena/auditoría en lugar de borrarse sin rastro.',
                'PySpark frente a SQL o Power Query: elegido en Fabric para estandarizar esquemas y escalar reglas de depuración reproducibles entre Bronze, Silver y Gold sin duplicar lógica en Power BI.',
                'Ordenación semántica y accesibilidad: `Month_Number` preparado en ETL para configurar *Ordenar por columna* en el modelo semántico, junto a una paleta de alto contraste pensada para legibilidad y daltonismo.'
            ],
            en: [
                'Explicit one-row-per-trip fact grain backed by conformed dimensions; in production, invalid records are routed to a quarantine/audit table rather than silently dropped.',
                'PySpark over SQL or Power Query: chosen in Fabric to standardize schemas and scale reproducible cleansing across Bronze, Silver, and Gold without scattering logic inside Power BI.',
                'Semantic sorting and accessibility: `Month_Number` prepared upstream to enable *Sort by Column* in the semantic model, paired with a high-contrast color-blind-friendly palette.'
            ]
        }
    }
];