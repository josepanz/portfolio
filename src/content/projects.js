import { orgs, repo } from "./links.js";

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
    links: [["code", orgs.konnectere]],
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
      ["code", orgs.tekoapp],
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
  {
    id: "pest",
    title: "HD Pest Detection",
    short: "HD Pest",
    theme: "naranja",
    summary: {
      es: "Mi tesis: plagas en papa, detectadas desde un dron",
      en: "My thesis: potato pests, detected from a drone",
    },
    problem: {
      es: "Revisar un cultivo planta por planta lleva tiempo, y en los datos hay muchas más muestras de una clase que de la otra, algo que engaña a los modelos.",
      en: "Checking a crop plant by plant takes time, and the data has far more samples of one class than the other, which misleads the models.",
    },
    solution: {
      es: "Una comparación entre redes neuronales y Random Forest con imágenes RGB y multiespectrales, para ver cómo cambian los resultados según el modelo, la función de pérdida y el umbral.",
      en: "A comparison of neural networks and Random Forest on RGB and multispectral images, to see how results change with the model, the loss function and the threshold.",
    },
    tech: ["Python", "TensorFlow", "scikit-learn", "Rasterio"],
    links: [["code", repo("hd-image-pest-detection-cnn-and-rf")]],
  },
  {
    id: "hilo",
    title: "Hilo",
    theme: "azul",
    shot: "shots/hilo.webp",
    shotAlt: { es: "Pantalla inicial de Hilo, con una plaza 3D que tiene un ñandutí dibujado en el piso", en: "Hilo title screen, a 3D plaza with ñandutí lace drawn on the ground" },
    caption: { es: "Pantalla inicial. Se juega en el navegador, en computadora o celular.", en: "Title screen. It runs in the browser, on desktop or mobile." },
    summary: {
      es: "Un juego 3D para aprender cómo funciona el código",
      en: "A 3D game for learning how the code works",
    },
    problem: {
      es: "Entender cómo se conectan varios sistemas leyendo solo documentación cuesta, y se olvida rápido.",
      en: "Understanding how several systems connect from documentation alone is hard, and easy to forget.",
    },
    solution: {
      es: "Una aventura por misiones que recorre Konnectere, Guardian y TekoApp: cada atacante representa un riesgo de OWASP y se vence con la defensa real del sistema.",
      en: "A mission-based adventure through Konnectere, Guardian and TekoApp: each attacker stands for an OWASP risk and is beaten with the system's real defence.",
    },
    tech: ["JavaScript", "three.js", "WebGL"],
    links: [["play", "https://josepanz.github.io/hilo/"]],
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
    install: "npm install @konnectere/konnectere-ui",
    url: "https://www.npmjs.com/org/konnectere",
    items: ["ui", "contracts", "bff-kit", "eslint-config", "tsconfig", "prettier-config", "commitlint-config"],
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
  ["hilo", "JavaScript", { es: "Juego 3D para aprender cómo se conectan mis sistemas.", en: "3D game for learning how my systems connect." }],
  ["guardian", "TypeScript", { es: "Toolkit de seguridad para Node y Java.", en: "Security toolkit for Node and Java." }],
  ["TekoApp-Backend", "TypeScript", { es: "API de TekoApp.", en: "TekoApp API." }],
  ["TekoApp-Frontend-Web", "TypeScript", { es: "Web de TekoApp con Next.js.", en: "TekoApp web app, built with Next.js." }],
  ["TekoApp-Frontend-Mobile", "Dart", { es: "App móvil de TekoApp con Flutter.", en: "TekoApp mobile app, built with Flutter." }],
  ["teko-backoffice-shell", "TypeScript", { es: "Backoffice de TekoApp para colaboradores, en construcción.", en: "TekoApp back office for staff, under construction." }],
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
