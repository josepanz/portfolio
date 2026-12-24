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
    tech: ["Java", "Spring Boot", "jPOS", "ISO-8583", "3-D Secure", "DB2", "PostgreSQL", "Oracle", "SQL Server"],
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
