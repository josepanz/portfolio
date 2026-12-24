export const career = [
  {
    company: "BEPSA S.A.E.C.A.",
    role: { es: "Tech Lead", en: "Tech Lead" },
    period: { es: "Noviembre de 2024 a hoy", en: "November 2024 to present" },
    desc: {
      es: "Líder técnico del portal para comercios: dirijo su migración y mantenimiento mientras desarrollo checkout con Cybersource, tokenización, promociones, tarjetas y servicios comunes junto a otros equipos.",
      en: "Technical lead of the merchant portal: I direct its migration and maintenance while building checkout with Cybersource, tokenization, promotions, cards and shared services with other teams.",
    },
  },
  {
    company: "BEPSA S.A.E.C.A.",
    role: { es: "Desarrollador backend senior", en: "Senior backend developer" },
    period: { es: "Diciembre de 2022 a noviembre de 2024", en: "December 2022 to November 2024" },
    desc: {
      es: "Incorporado al equipo interno por mi desempeño como tercerizado. Switch transaccional con Java y jPOS, QR en POS, cajeros y servicios externos, HSM y microservicios.",
      en: "Hired in-house because of my performance as a contractor. Transaction switch with Java and jPOS, QR on POS, ATMs and external services, HSM and microservices.",
    },
  },
  {
    company: "I.T. Alianza S.A.",
    role: { es: "Desarrollador backend semi senior", en: "Mid-level backend developer" },
    period: { es: "Noviembre de 2021 a diciembre de 2022", en: "November 2021 to December 2022" },
    desc: {
      es: "Tercerizado para BEPSA: reingeniería del switch con Java y jPOS, pagos QR, reversas automáticas con SAF e integración con Visa, Mastercard y Dinelco.",
      en: "Contractor for BEPSA: switch re-engineering with Java and jPOS, QR payments, automatic SAF reversals and integration with Visa, Mastercard and Dinelco.",
    },
  },
  {
    company: "Konecta S.A.",
    role: { es: "Desarrollador full stack junior", en: "Junior full stack developer" },
    period: { es: "Marzo a noviembre de 2021", en: "March to November 2021" },
    desc: {
      es: "Sistemas con Java, Spring y JavaScript para Núcleo S.A. y ANEAES.",
      en: "Systems with Java, Spring and JavaScript for Núcleo S.A. and ANEAES.",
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

export const work = [
  {
    id: "portal",
    title: { es: "Portal para comercios 3.0", en: "Merchant portal 3.0" },
    short: { es: "Portal web", en: "Web portal" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Lideré la migración de la versión 2.0 a la 3.0, de un monolito en Express a una arquitectura modular, y dirijo su mantenimiento y evolución.",
      en: "I led the migration from version 2.0 to 3.0, from an Express monolith to a modular architecture, and I direct its maintenance and evolution.",
    },
    tech: ["Next.js", "React", "NestJS", "Prisma", "PostgreSQL"],
  },
  {
    id: "checkout",
    title: { es: "Checkout y links de pago", en: "Checkout and payment links" },
    short: { es: "Checkout", en: "Checkout" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Cobros en línea con links creados desde el portal o con un iframe integrado al sitio del comercio, con autenticación 3-D Secure integrada con Cybersource.",
      en: "Online payments through links created in the portal or an iframe embedded in the merchant’s site, with 3-D Secure authentication integrated with Cybersource.",
    },
    tech: ["NestJS", "React", "3-D Secure", "Cybersource"],
  },
  {
    id: "tokens",
    title: { es: "Catastro de tarjetas y pagos recurrentes", en: "Card enrollment and recurring payments" },
    short: { es: "Tokenización", en: "Tokenization" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Registro de tarjetas con tokenización, para volver a pagar o programar cobros recurrentes sin exponer los datos de la tarjeta.",
      en: "Card enrollment with tokenization, to pay again or schedule recurring charges without exposing card data.",
    },
    tech: ["NestJS", "Tokenización", "Prisma"],
    techEn: { "Tokenización": "Tokenization" },
  },
  {
    id: "promotions",
    title: { es: "Motor de promociones", en: "Promotions engine" },
    short: { es: "Promociones", en: "Promotions" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Alta, consulta y mantenimiento de las promociones y de las reglas con las que se aplican.",
      en: "Creation, lookup and maintenance of promotions and the rules that apply them.",
    },
    tech: ["NestJS", "Sequelize", "SQL"],
  },
  {
    id: "cards",
    title: { es: "Administración y auditoría de tarjetas", en: "Card management and auditing" },
    short: { es: "Tarjetas", en: "Cards" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Gestión de tarjetas durante todo su ciclo de vida, con un registro de auditoría de cada cambio.",
      en: "Card management across the full life cycle, with an audit trail of every change.",
    },
    tech: ["NestJS", "Java", "SQL"],
  },
  {
    id: "backoffice",
    title: { es: "Backoffice y gestión de contenidos", en: "Back office and content management" },
    short: { es: "Backoffice", en: "Back office" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Las herramientas con las que los equipos internos administran el portal, publican sus contenidos y dan soporte a la operación.",
      en: "The tools internal teams use to manage the portal, publish its content and support its operation.",
    },
    tech: ["React", "NestJS", "Prisma", "TypeScript"],
  },
  {
    id: "internal",
    title: { es: "Core interno con micro frontends", en: "Internal core with micro frontends" },
    short: { es: "Micro frontends", en: "Micro frontends" },
    client: { es: "BEPSA", en: "BEPSA" },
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
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Inicio de sesión para personas, códigos OTP y comunicación segura entre servicios (M2M), con captcha para frenar el abuso automatizado.",
      en: "Sign-in for people, OTP codes and secure machine-to-machine (M2M) communication, with captcha to stop automated abuse.",
    },
    tech: ["NestJS", "Prisma", "M2M", "OTP", "Captcha"],
  },
  {
    id: "notifications",
    title: { es: "Notificaciones y mensajería", en: "Notifications and messaging" },
    short: { es: "Notificaciones", en: "Notifications" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Un servicio común para enviar SMS y correos, difundir avisos masivos y entregar mensajes en la bandeja de cada usuario.",
      en: "A shared service that sends SMS and email, broadcasts notices and delivers messages to each user’s inbox.",
    },
    tech: ["NestJS", "Prisma", "SMS", "Email"],
  },
  {
    id: "acquiring",
    title: { es: "Sistemas de adquirencia", en: "Acquiring systems" },
    short: { es: "Adquirencia", en: "Acquiring" },
    client: { es: "BEPSA", en: "BEPSA" },
    desc: {
      es: "Servicios para la operación de los comercios adheridos, conectados a los sistemas centrales.",
      en: "Services for merchant acquiring operations, connected to core systems.",
    },
    tech: ["NestJS", "Sequelize", "SQL"],
  },
  {
    id: "switch",
    title: { es: "Switch transaccional y marcas", en: "Transaction switch and card networks" },
    short: { es: "Switch", en: "Switch" },
    client: { es: "BEPSA y Dinelco", en: "BEPSA and Dinelco" },
    desc: {
      es: "Integración con Visa, Mastercard y Dinelco, y reversas automáticas con store and forward (SAF) cuando una operación no se completa.",
      en: "Integration with Visa, Mastercard and Dinelco, and automatic reversals through store and forward (SAF) when an operation does not complete.",
    },
    tech: ["Java", "jPOS", "ISO-8583", "SAF"],
  },
  {
    id: "qr",
    title: { es: "Pagos con código QR", en: "QR code payments" },
    short: { es: "Pagos QR", en: "QR payments" },
    client: { es: "BEPSA y Dinelco", en: "BEPSA and Dinelco" },
    desc: {
      es: "Generación de QR, pagos, consultas y reversas en terminales POS, cajeros y páginas de terceros conectadas por HTTP.",
      en: "QR generation, payments, queries and reversals on POS terminals, ATMs and third-party sites connected over HTTP.",
    },
    tech: ["Java", "jPOS", "ISO-8583", "HTTP"],
  },
  {
    id: "atm",
    title: { es: "Cajeros recicladores y en dólares", en: "Recycler and US dollar ATMs" },
    short: { es: "Cajeros", en: "ATMs" },
    client: { es: "Dinelco", en: "Dinelco" },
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
    client: { es: "BEPSA", en: "BEPSA" },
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
    client: { es: "Núcleo S.A. y ANEAES", en: "Núcleo S.A. and ANEAES" },
    desc: {
      es: "Desarrollo full stack en Konecta para la telefónica Núcleo S.A. y para ANEAES, la agencia que acredita la educación superior.",
      en: "Full stack development at Konecta for the telecom company Núcleo S.A. and for ANEAES, the agency that accredits higher education.",
    },
    tech: ["Java", "Spring", "WildFly", "JBoss"],
  },
];
