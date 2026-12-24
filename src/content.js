// Todo el contenido del sitio y del CV. Los textos van como { es, en }.
export const links = {
  email: "josepanza1@gmail.com",
  linkedin: "https://www.linkedin.com/in/jose-panza/",
  github: "https://github.com/josepanz",
};
const repo = (name) => `${links.github}/${name}`;

export const ui = {
  es: {
    skip: "Saltar al contenido",
    menu: "Menú",
    nav: { path: "Trayectoria", work: "En producción", roles: "Qué hago", projects: "Proyectos", repos: "Repositorios", contact: "Contacto" },
    switchLang: "English",
    motion: "Animaciones",
    enableMotion: "Activar animaciones",
    theme: { label: "Tema de colores", light: "Claro", dark: "Oscuro", system: "Según el sistema" },
    hero: {
      role: "Tech Lead, backend y pagos",
      sub: "Dirijo equipos y diseño sistemas que procesan pagos en Paraguay. También soy desarrollador full stack senior, staff engineer y especialista en seguridad de aplicaciones.",
      facts: [
        "Tech Lead en BEPSA desde noviembre de 2024",
        "Diez años en tecnología, los últimos cinco en pagos",
        "Ingeniero en Informática, Universidad Autónoma de Asunción",
      ],
      path: "Ver trayectoria",
      cv: "Descargar CV",
      contact: "Escribirme",
      photo: "Retrato de Jose Panza",
    },
    roles: "Lidero el equipo y sigo cerca del código",
    security: { title: "Seguridad desde los tres lados", intro: "Ataco, defiendo y cierro el ciclo entre ambos, siempre en entornos autorizados." },
    packages: { title: "Paquetes publicados", intro: "Librerías de Guardian y Konnectere listas para instalar desde los registros públicos.", link: "Ver en" },
    methods: "Cómo trabajo",
    projects: {
      title: "Proyectos propios",
      intro: "Código abierto que diseñé y construí. Cada uno tiene su propio ñandutí.",
      problem: "El problema",
      solution: "La solución",
      code: "Ver código",
      site: "Abrir el sitio",
    },
    work: { title: "Sistemas en producción", intro: "Trabajo para redes de pago, comercios e instituciones. El código es privado; el alcance, este." },
    path: { title: "De soporte técnico a Tech Lead", education: "Formación" },
    repos: { title: "Repositorios", all: "Todos", more: "Mostrar los", less: "Mostrar menos", filter: "Filtrar por lenguaje", github: "Ver todo en GitHub" },
    life: {
      title: "Fuera del código",
      intro: "La música es mi otro lenguaje. El resto del tiempo libre se lo reparten las buenas historias y la tecnología.",
      hobbies: [
        ["Música", "Canto y toco guitarra, teclado, piano y ukelele."],
        ["Videojuegos", "Aventuras, exploración y mundos abiertos."],
        ["Anime y series", "Historias para ver de a un capítulo más."],
        ["Podcasts", "De comedia, para cambiar de aire."],
      ],
      play: "Tocá un acorde",
      hint: "Marcá los trastes para armar un acorde y rasgueá sobre la roseta o con el botón. Tiene sonido.",
      string: "Cuerda",
      fret: "Traste",
      open: "al aire",
      clear: "Soltar trastes",
      strum: "Rasguear",
    },
    contact: {
      title: "Conversemos",
      sub: "Estoy abierto a consultoría, arquitectura de sistemas y roles de liderazgo en ingeniería.",
    },
    carousel: { carousel: "carrusel", prev: "Anterior", next: "Siguiente" },
    footer: "Hecho en Limpio, Paraguay. El ñandutí es un encaje tradicional paraguayo; su nombre significa telaraña en guaraní.",
  },
  en: {
    skip: "Skip to content",
    menu: "Menu",
    nav: { path: "Career", work: "In production", roles: "What I do", projects: "Projects", repos: "Repositories", contact: "Contact" },
    switchLang: "Español",
    motion: "Animations",
    enableMotion: "Turn on animations",
    theme: { label: "Color theme", light: "Light", dark: "Dark", system: "Match system" },
    hero: {
      role: "Tech Lead, backend and payments",
      sub: "I lead teams and design systems that process payments in Paraguay. I am also a senior full stack developer, staff engineer and application security specialist.",
      facts: [
        "Tech Lead at BEPSA since November 2024",
        "Ten years in technology, the last five in payments",
        "Computer engineer, Universidad Autónoma de Asunción",
      ],
      path: "See career",
      cv: "Download CV (Spanish)",
      contact: "Email me",
      photo: "Portrait of Jose Panza",
    },
    roles: "I lead the team and stay close to the code",
    security: { title: "Security from all three sides", intro: "I attack, defend and close the loop between both, always in authorized environments." },
    packages: { title: "Published packages", intro: "Guardian and Konnectere libraries, ready to install from the public registries.", link: "See on" },
    methods: "How I work",
    projects: {
      title: "My own projects",
      intro: "Open source I designed and built. Each one has its own ñandutí lace.",
      problem: "The problem",
      solution: "The solution",
      code: "View code",
      site: "Open the site",
    },
    work: { title: "Systems in production", intro: "Work for payment networks, merchants and institutions. The code is private; this is the scope." },
    path: { title: "From help desk to Tech Lead", education: "Education" },
    repos: { title: "Repositories", all: "All", more: "Show all", less: "Show fewer", filter: "Filter by language", github: "See everything on GitHub" },
    life: {
      title: "Away from the code",
      intro: "Music is my other language. Good stories and technology share the rest of my free time.",
      hobbies: [
        ["Music", "I sing and play guitar, keyboard, piano and ukulele."],
        ["Video games", "Adventure, exploration and open worlds."],
        ["Anime and series", "Stories worth one more episode."],
        ["Podcasts", "Comedy ones, for a change of pace."],
      ],
      play: "Play a chord",
      hint: "Press the frets to build a chord, then strum over the rosette or use the button. It makes sound.",
      string: "String",
      fret: "Fret",
      open: "open",
      clear: "Clear frets",
      strum: "Strum",
    },
    contact: {
      title: "Let’s talk",
      sub: "I am open to consulting, systems architecture and engineering leadership roles.",
    },
    carousel: { carousel: "carousel", prev: "Previous", next: "Next" },
    footer: "Made in Limpio, Paraguay. Ñandutí is a traditional Paraguayan lace; its name means spider web in Guaraní.",
  },
};

export const roles = [
  {
    id: "lead",
    title: { es: "Liderazgo técnico", en: "Technical leadership" },
    desc: {
      es: "Defino el rumbo técnico, reviso código, acompaño a cada persona del equipo y colaboro con otros equipos cuando un proyecto lo necesita.",
      en: "I set technical direction, review code, support each person on the team and work with other teams when a project needs it.",
    },
    tech: ["Clean Architecture", "Code review", "CI/CD", "Docker", "Kubernetes", "Jenkins", "GitHub Actions", "ELK Stack"],
  },
  {
    id: "payments",
    title: { es: "Arquitectura y pagos", en: "Architecture and payments" },
    desc: {
      es: "Diseño switches transaccionales, microservicios e integraciones con sistemas heredados que no pueden detenerse.",
      en: "I design transaction switches, microservices and integrations with legacy systems that cannot stop.",
    },
    tech: ["Java", "Spring Boot", "jPOS", "ISO-8583", "DB2", "PostgreSQL", "Oracle", "SQL Server"],
  },
  {
    id: "fullstack",
    title: { es: "Desarrollo full stack", en: "Full stack development" },
    desc: {
      es: "Construyo el producto completo: API, web y aplicación móvil, con pruebas y despliegue automatizado.",
      en: "I build the whole product: API, web and mobile app, with tests and automated deployment.",
    },
    tech: ["TypeScript", "React", "Next.js", "NestJS", "Prisma", "Sequelize", "Flutter", "Python"],
  },
  {
    id: "appsec",
    title: { es: "Seguridad de aplicaciones", en: "Application security" },
    desc: {
      es: "Aplico desarrollo seguro desde el diseño, ajusto perfiles de WAF y pruebo los controles antes de que lo haga alguien más.",
      en: "I apply secure development from the design stage, tune WAF profiles and test the controls before someone else does.",
    },
    tech: ["OWASP", "WAF", "OAuth 2.1", "OIDC", "M2M", "MFA", "HSM", "Cifrado post-cuántico"],
    techEn: { "Cifrado post-cuántico": "Post-quantum cryptography" },
  },
];

export const security = [
  {
    id: "red",
    title: "Red team",
    theme: "naranja",
    desc: {
      es: "Pruebo las aplicaciones como lo haría un atacante: inyecciones, control de acceso, SSRF, autenticación y abuso de la lógica de negocio.",
      en: "I test applications the way an attacker would: injection, access control, SSRF, authentication and business logic abuse.",
    },
  },
  {
    id: "blue",
    title: "Blue team",
    theme: "azul",
    desc: {
      es: "Analizo registros e incidentes, ajusto perfiles de WAF y diseño detecciones para frenar ataques reales.",
      en: "I analyze logs and incidents, tune WAF profiles and design detections to stop real attacks.",
    },
  },
  {
    id: "purple",
    title: "Purple team",
    theme: "verde",
    desc: {
      es: "Convierto cada ataque en un control verificado: hallazgo, corrección, detección y nueva prueba, con referencia a OWASP, CWE y CVE.",
      en: "I turn each attack into a verified control: finding, fix, detection and retest, mapped to OWASP, CWE and CVE.",
    },
  },
];

export const packages = [
  {
    id: "guardian-npm",
    title: { es: "Guardian en npm", en: "Guardian on npm" },
    registry: "npm",
    theme: "naranja",
    install: "npm install @josepanz/guardian-core",
    url: "https://www.npmjs.com/~josepanz",
    items: ["core", "nestjs", "express", "client", "react", "captcha-widget"],
  },
  {
    id: "guardian-maven",
    title: { es: "Guardian en Maven Central", en: "Guardian on Maven Central" },
    registry: "Maven Central",
    theme: "azul",
    install: "io.github.josepanz.guardian:guardian-core",
    url: "https://central.sonatype.com/namespace/io.github.josepanz.guardian",
    items: ["core", "client", "servlet-javax", "servlet-jakarta", "spring-boot2-starter", "spring-boot3-starter"],
  },
  {
    id: "konnectere-npm",
    title: { es: "Konnectere en npm", en: "Konnectere on npm" },
    registry: "npm",
    theme: "verde",
    install: "npm install @josepanz/konnectere-ui",
    url: "https://www.npmjs.com/~josepanz",
    items: ["ui", "contracts", "bff-kit", "eslint-config", "tsconfig", "prettier-config", "commitlint-config"],
  },
];

export const methods = [
  {
    id: "agentic",
    title: { es: "Ingeniería con agentes", en: "Agentic engineering" },
    desc: {
      es: "Coordino agentes de IA con reglas, permisos y revisión humana. La decisión final siempre es mía.",
      en: "I coordinate AI agents with rules, permissions and human review. The final call is always mine.",
    },
  },
  {
    id: "sdd",
    title: { es: "Especificación primero (SDD)", en: "Spec-driven development (SDD)" },
    desc: {
      es: "Antes de escribir código hay una especificación formal y verificable, que guía a personas y agentes por igual.",
      en: "A formal, verifiable specification comes before any code and guides people and agents alike.",
    },
  },
  {
    id: "tdd",
    title: { es: "Pruebas primero (TDD)", en: "Test-driven development (TDD)" },
    desc: {
      es: "La prueba define el comportamiento esperado antes que el código y lo protege después.",
      en: "The test defines the expected behavior before the code does, and protects it afterwards.",
    },
  },
  {
    id: "odd",
    title: { es: "Desarrollo orgánico (ODD)", en: "Organic-driven development (ODD)" },
    desc: {
      es: "La planificación, la documentación y la ejecución se ajustan al tamaño de la tarea y a su contexto.",
      en: "Planning, documentation and execution scale with the size of the task and its context.",
    },
  },
];

export const projects = [
  {
    id: "guardian",
    title: "Guardian",
    theme: "azul",
    summary: {
      es: "Toolkit de seguridad para Node y Java",
      en: "Security toolkit for Node and Java",
    },
    problem: {
      es: "Cada aplicación termina resolviendo a su manera el inicio de sesión, las claves de API y la firma de solicitudes.",
      en: "Every application ends up solving sign-in, API keys and request signing in its own way.",
    },
    solution: {
      es: "Un servidor OAuth 2.1 y OIDC con MFA, passkeys y captcha propio, más librerías que producen los mismos bytes en ambos lenguajes e incluyen perfiles post-cuánticos.",
      en: "An OAuth 2.1 and OIDC server with MFA, passkeys and its own captcha, plus libraries that produce identical bytes in both languages and include post-quantum profiles.",
    },
    tech: ["TypeScript", "NestJS", "Java", "PostgreSQL", "Helm"],
    links: [["code", repo("guardian")]],
  },
  {
    id: "konnectere",
    title: "Konnectere",
    theme: "naranja",
    summary: {
      es: "Plataforma de micro frontends para sistemas internos",
      en: "Micro frontend platform for internal systems",
    },
    problem: {
      es: "Los ERP, CRM y backoffice crecen hasta que ningún equipo puede publicar un cambio sin esperar a los demás.",
      en: "ERPs, CRMs and back offices grow until no team can ship a change without waiting for the others.",
    },
    solution: {
      es: "Once repositorios que se publican por separado: un shell que compone los módulos, un backend por dominio, un sistema de diseño y contratos compartidos.",
      en: "Eleven repositories released independently: a shell that composes the modules, one backend per domain, a design system and shared contracts.",
    },
    tech: ["React", "NestJS", "Keycloak", "Redis", "Kubernetes"],
    links: [["code", repo("konnectere-platform")]],
  },
  {
    id: "tekoapp",
    title: "TekoApp",
    theme: "verde",
    shot: "shots/tekoapp.webp",
    shotAlt: { es: "Panel de administración de TekoApp con datos de prueba", en: "TekoApp admin dashboard with test data" },
    caption: { es: "Panel de administración con datos de prueba", en: "Admin dashboard with test data" },
    summary: {
      es: "Servicios de oficio, cerca y en tiempo real",
      en: "Skilled trades, nearby and in real time",
    },
    problem: {
      es: "Encontrar un electricista o plomero de confianza todavía depende de que alguien te pase un número.",
      en: "Finding an electrician or plumber you can trust still depends on someone passing you a number.",
    },
    solution: {
      es: "Una plataforma con API, web y app móvil: solicitudes geolocalizadas, seguimiento en vivo, presupuestos, contratos, pagos y calificaciones mutuas.",
      en: "A platform with API, web and mobile app: location-based requests, live tracking, quotes, contracts, payments and two-way ratings.",
    },
    tech: ["NestJS", "Next.js", "Flutter", "PostgreSQL", "MongoDB"],
    links: [
      ["code", repo("TekoApp-Backend")],
      ["site", "https://teko-app-frontend-web.vercel.app"],
    ],
  },
  {
    id: "pronostica",
    title: "Pronostica Ysyry",
    theme: "azul",
    shot: "shots/pronostica.webp",
    shotAlt: { es: "Portada de Pronostica Ysyry con el nivel del río Paraguay", en: "Pronostica Ysyry home page showing the Paraguay River level" },
    caption: { es: "Captura del 24 de diciembre de 2026. Iniciativa independiente, no emite alertas.", en: "Captured on 24 December 2026. Independent initiative; it does not issue alerts." },
    summary: {
      es: "Observatorio abierto del agua en Paraguay",
      en: "Open water observatory for Paraguay",
    },
    problem: {
      es: "Los datos oficiales del río existen, pero están dispersos y cuesta relacionarlos con un lugar concreto.",
      en: "Official river data exists, but it is scattered and hard to relate to a specific place.",
    },
    solution: {
      es: "Un sitio que junta las lecturas cada día, conserva su fuente y las muestra con la elevación del terreno de cualquier punto del mapa.",
      en: "A site that gathers readings every day, keeps their source and shows them with the terrain elevation of any point on the map.",
    },
    tech: ["TypeScript", "MapLibre", "Python", "GitHub Actions"],
    links: [
      ["code", repo("pronostica-ysyry-py")],
      ["site", "https://josepanz.github.io/pronostica-ysyry-py/"],
    ],
  },
  {
    id: "jarvis",
    title: "Jarvis Gesture HUD",
    short: "Jarvis",
    theme: "amarillo",
    summary: {
      es: "La computadora, controlada con las manos",
      en: "Your computer, controlled by hand",
    },
    problem: {
      es: "Controlar una computadora por gestos suele exigir hardware especial o programas pesados.",
      en: "Controlling a computer with gestures usually takes special hardware or heavy software.",
    },
    solution: {
      es: "Una app que usa solo la cámara web: mueve el mouse, hace scroll y zoom, escribe en un teclado flotante y responde con voz sin conexión.",
      en: "An app that only needs a webcam: it moves the mouse, scrolls, zooms, types on a floating keyboard and answers with offline voice.",
    },
    tech: ["Python", "Windows", "macOS", "Linux"],
    links: [["code", repo("jarvis-gesture-hud")]],
  },
  {
    id: "hsm",
    title: "HSM Thales Client",
    short: "HSM Thales",
    theme: "verde",
    summary: {
      es: "Criptografía de pagos, explicada con código",
      en: "Payment cryptography, explained in code",
    },
    problem: {
      es: "Integrar un módulo de seguridad de pagos implica un protocolo poco documentado y errores difíciles de rastrear.",
      en: "Integrating a payment security module means a poorly documented protocol and errors that are hard to trace.",
    },
    solution: {
      es: "Un cliente con arquitectura hexagonal para payShield 9000 y 10K, con conmutación entre nodos y un adaptador de ejemplo para Thales Luna.",
      en: "A client with hexagonal architecture for payShield 9000 and 10K, with failover between nodes and a sample adapter for Thales Luna.",
    },
    tech: ["Java 17", "Spring Boot", "PKCS#11"],
    links: [["code", repo("hsm-thales-client")]],
  },
];

export const work = [
  {
    id: "portal",
    title: { es: "Portal para comercios 3.0", en: "Merchant portal 3.0" },
    short: { es: "Portal web", en: "Web portal" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "Lideré la migración de la versión 2.0 a la 3.0: de un monolito en Express a una arquitectura modular, con las reglas de negocio separadas de la base de datos.",
      en: "I led the migration from version 2.0 to 3.0: from an Express monolith to a modular architecture, with business rules decoupled from the database.",
    },
    tech: ["Next.js", "React", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    id: "backoffice",
    title: { es: "Backoffice del portal", en: "Portal back office" },
    short: { es: "Backoffice", en: "Back office" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "La herramienta con la que los equipos internos administran el portal para comercios y dan soporte a su operación.",
      en: "The tool internal teams use to manage the merchant portal and support its operation.",
    },
    tech: ["React", "NestJS", "Prisma", "TypeScript"],
  },
  {
    id: "internal",
    title: { es: "Sistema interno con micro frontends", en: "Internal system with micro frontends" },
    short: { es: "Micro frontends", en: "Micro frontends" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "Una plataforma interna dividida en módulos, para que cada equipo desarrolle y publique su parte sin frenar al resto.",
      en: "An internal platform split into modules, so each team can build and release its part without holding up the others.",
    },
    tech: ["React", "Vite", "NestJS", "TypeScript"],
  },
  {
    id: "auth",
    title: { es: "Autenticación y control de acceso", en: "Authentication and access control" },
    short: { es: "Autenticación", en: "Authentication" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "Inicio de sesión para personas y comunicación segura entre servicios (M2M), con captcha para frenar el abuso automatizado.",
      en: "Sign-in for people and secure machine-to-machine (M2M) communication, with captcha to stop automated abuse.",
    },
    tech: ["NestJS", "Prisma", "M2M", "Captcha"],
  },
  {
    id: "acquiring",
    title: { es: "Sistemas de adquirencia", en: "Acquiring systems" },
    short: { es: "Adquirencia", en: "Acquiring" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "Servicios para la operación de los comercios adheridos, conectados a los sistemas centrales.",
      en: "Services for merchant acquiring operations, connected to core systems.",
    },
    tech: ["NestJS", "Sequelize", "SQL"],
  },
  {
    id: "notifications",
    title: { es: "Notificaciones a clientes", en: "Customer notifications" },
    short: { es: "Notificaciones", en: "Notifications" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "Envío de SMS, correo y otros avisos desde un servicio común para las aplicaciones de la empresa.",
      en: "SMS, email and other notices sent from a shared service used by the company’s applications.",
    },
    tech: ["NestJS", "Prisma", "SMS", "Email"],
  },
  {
    id: "qr",
    title: { es: "Pagos con código QR", en: "QR code payments" },
    short: { es: "Pagos QR", en: "QR payments" },
    client: { es: "Red de pagos", en: "Payment network" },
    desc: {
      es: "Generación, procesamiento y reversión automática de pagos QR en terminales POS, portales comerciales y cajeros.",
      en: "Generation, processing and automatic reversal of QR payments on POS terminals, merchant portals and ATMs.",
    },
    tech: ["Java", "jPOS", "ISO-8583"],
  },
  {
    id: "atm",
    title: { es: "Cajeros recicladores y en dólares", en: "Recycler and US dollar ATMs" },
    short: { es: "Cajeros", en: "ATMs" },
    client: { es: "Red de pagos", en: "Payment network" },
    desc: {
      es: "Flujos transaccionales para cajeros que reciben y entregan efectivo, con PIN cifrado mediante módulos de seguridad HSM.",
      en: "Transaction flows for ATMs that take in and dispense cash, with PINs encrypted by hardware security modules (HSM).",
    },
    tech: ["Java", "jPOS", "HSM"],
  },
  {
    id: "loyalty",
    title: { es: "Puntos de fidelidad", en: "Loyalty points" },
    short: { es: "Fidelidad", en: "Loyalty" },
    client: { es: "Medios de pago", en: "Payments company" },
    desc: {
      es: "Consulta de saldo y canje de puntos en tiempo real, integrados con los sistemas centrales.",
      en: "Real-time balance queries and point redemption, integrated with core systems.",
    },
    tech: ["Java", "ISO-8583", "SQL"],
  },
  {
    id: "konecta",
    title: { es: "Plataformas institucionales", en: "Institutional platforms" },
    short: { es: "Instituciones", en: "Institutions" },
    client: { es: "Consultora de software", en: "Software consultancy" },
    desc: {
      es: "Desarrollo full stack para una empresa de telecomunicaciones y para un organismo público de educación.",
      en: "Full stack development for a telecom company and for a public education agency.",
    },
    tech: ["Java", "Spring", "WildFly", "JBoss"],
  },
];

export const career = [
  {
    company: "BEPSA S.A.E.C.A.",
    role: { es: "Tech Lead", en: "Tech Lead" },
    period: { es: "Noviembre de 2024 a hoy", en: "November 2024 to present" },
    desc: {
      es: "Dirección técnica del equipo y trabajo transversal con otros equipos de la empresa: portal para comercios, micro frontends, autenticación y desarrollo seguro.",
      en: "Technical direction of the team and cross-team work throughout the company: merchant portal, micro frontends, authentication and secure development.",
    },
  },
  {
    company: "BEPSA S.A.E.C.A.",
    role: { es: "Desarrollador backend senior", en: "Senior backend developer" },
    period: { es: "Diciembre de 2022 a noviembre de 2024", en: "December 2022 to November 2024" },
    desc: {
      es: "Switches transaccionales con Java y jPOS, integraciones HSM, y microservicios sobre Docker y Kubernetes.",
      en: "Transaction switches with Java and jPOS, HSM integrations, and microservices on Docker and Kubernetes.",
    },
  },
  {
    company: "I.T. Alianza S.A.",
    role: { es: "Desarrollador backend semi senior", en: "Mid-level backend developer" },
    period: { es: "Noviembre de 2021 a diciembre de 2022", en: "November 2021 to December 2022" },
    desc: {
      es: "Reingeniería de la arquitectura transaccional de una empresa de medios de pago con Java y jPOS.",
      en: "Re-engineering of a payments company’s transaction architecture with Java and jPOS.",
    },
  },
  {
    company: "Konecta S.A.",
    role: { es: "Desarrollador full stack junior", en: "Junior full stack developer" },
    period: { es: "Marzo a noviembre de 2021", en: "March to November 2021" },
    desc: {
      es: "Sistemas con Java, Spring y JavaScript para una empresa de telecomunicaciones y un organismo público.",
      en: "Systems with Java, Spring and JavaScript for a telecom company and a public agency.",
    },
  },
  {
    company: "CAST S.R.L.",
    role: { es: "Desarrollador backend junior", en: "Junior backend developer" },
    period: { es: "Enero de 2019 a febrero de 2021", en: "January 2019 to February 2021" },
    desc: {
      es: "Desarrollo Android, web y procesos en Java, JavaScript y SQL para productos móviles y web.",
      en: "Android, web and process development in Java, JavaScript and SQL for mobile and web products.",
    },
  },
  {
    company: "Systec S.A.",
    role: { es: "Soporte técnico", en: "Technical support" },
    period: { es: "Diciembre de 2016 a enero de 2019", en: "December 2016 to January 2019" },
    desc: {
      es: "Equipos, impresoras, redes y cableado para una entidad bancaria.",
      en: "Computers, printers, networks and cabling for a bank.",
    },
  },
];

export const education = [
  {
    title: { es: "Ingeniería en Informática", en: "Computer Engineering degree" },
    school: "Universidad Autónoma de Asunción (UAA)",
    desc: {
      es: "Énfasis en sistemas informáticos. Tesis sobre detección de plagas en cultivos de papa con aprendizaje automático.",
      en: "Focus on information systems. Thesis on detecting pests in potato crops with machine learning.",
    },
  },
  {
    title: { es: "Técnico en Informática", en: "IT technician" },
    school: "Universidad Tecnológica Intercontinental (UTIC)",
  },
];

export const repos = [
  ["node-starter-backend", "TypeScript", { es: "Base para servicios NestJS con permisos, auditoría, colas y observabilidad.", en: "Starter for NestJS services with permissions, auditing, queues and observability." }],
  ["hd-image-pest-detection-cnn-and-rf", "Python", { es: "Mi tesis: redes neuronales y Random Forest para detectar plagas en papa.", en: "My thesis: neural networks and Random Forest to detect potato pests." }],
  ["QRGenerator", "Java", { es: "Genera y lee códigos QR con el estándar EMVCo.", en: "Generates and reads QR codes using the EMVCo standard." }],
  ["Proyecto-Observatorio-PY", "JavaScript", { es: "Propuesta de transparencia y auditoría ciudadana del Estado.", en: "Proposal for government transparency and citizen auditing." }],
  ["KRPP", "Java", { es: "Sistema de gestión de estacionamientos.", en: "Parking management system." }],
  ["metter-toledo-backend", "TypeScript", { es: "API para conectar dispositivos Mettler Toledo.", en: "API to connect Mettler Toledo devices." }],
  ["PorMariaApp", "Dart", { es: "Aplicación móvil del Grupo Por María.", en: "Mobile app for Grupo Por María." }],
  ["PorMariaAppApi", "Java", { es: "API que alimenta la aplicación Por María.", en: "API behind the Por María app." }],
  ["portfolio", "JavaScript", { es: "El código de este sitio.", en: "The code of this site." }],
  ["guardian", "TypeScript", { es: "Toolkit de seguridad para Node y Java.", en: "Security toolkit for Node and Java." }],
  ["TekoApp-Backend", "TypeScript", { es: "API de TekoApp.", en: "TekoApp API." }],
  ["TekoApp-Frontend-Web", "TypeScript", { es: "Web de TekoApp con Next.js.", en: "TekoApp web app, built with Next.js." }],
  ["TekoApp-Frontend-Mobile", "Dart", { es: "App móvil de TekoApp con Flutter.", en: "TekoApp mobile app, built with Flutter." }],
  ["pronostica-ysyry-py", "TypeScript", { es: "Observatorio abierto del agua en Paraguay.", en: "Open water observatory for Paraguay." }],
  ["jarvis-gesture-hud", "Python", { es: "Control de la computadora por gestos.", en: "Computer control through hand gestures." }],
  ["hsm-thales-client", "Java", { es: "Cliente para módulos de seguridad de pagos Thales.", en: "Client for Thales payment security modules." }],
  ["konnectere-platform", "TypeScript", { es: "Contratos, plantillas y configuración compartida de Konnectere.", en: "Konnectere shared contracts, templates and configuration." }],
  ["konnectere-shell", "TypeScript", { es: "Aplicación que compone los micro frontends.", en: "Host application that composes the micro frontends." }],
  ["konnectere-ui", "TypeScript", { es: "Sistema de diseño con Tailwind y React.", en: "Design system with Tailwind and React." }],
  ["konnectere-auth-web", "TypeScript", { es: "Pantallas de autenticación y manejo de sesión.", en: "Authentication screens and session handling." }],
  ["konnectere-auth-bff", "TypeScript", { es: "Backend de autenticación OIDC.", en: "OIDC authentication backend." }],
  ["konnectere-admin-web", "TypeScript", { es: "Administración de usuarios, roles y auditoría.", en: "User, role and audit administration." }],
  ["konnectere-admin-bff", "TypeScript", { es: "Backend de administración.", en: "Administration backend." }],
  ["konnectere-crm-web", "TypeScript", { es: "CRM de ejemplo: empresas, contactos y ventas.", en: "Sample CRM: companies, contacts and deals." }],
  ["konnectere-crm-bff", "TypeScript", { es: "Backend del CRM de ejemplo.", en: "Backend for the sample CRM." }],
  ["konnectere-content", "TypeScript", { es: "Servicio de email, SMS y notificaciones push.", en: "Email, SMS and push notification service." }],
  ["konnectere-content-web", "TypeScript", { es: "Administración de plantillas y mensajes.", en: "Template and message administration." }],
].map(([name, language, desc]) => ({ name, language, desc, url: repo(name) }));
