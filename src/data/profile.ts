export type Locale = "en" | "es";

export interface Metric {
  value: string;
  label: string;
}

export interface CoreBadge {
  label: string;
  href: string;
  icon: "fireblocks" | "gtr";
}

export interface CurrentWork {
  id: string;
  label: string;
  name: string;
  title: string;
  description: string;
  coreLabel?: string;
  coreBadges?: CoreBadge[];
  tags: string[];
  link?: { label: string; href: string };
}

export interface ExperienceItem {
  role: string;
  company: string;
  companyUrl?: string;
  period: string;
  location?: string;
  summary: string;
  impact: string[];
  stack: string[];
  stackLinks?: Record<string, string>;
  current?: boolean;
}

export interface ExpertiseArea {
  icon: "backend" | "finance" | "platform";
  title: string;
  description: string;
  items: string[];
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  companyUrl: string;
  authorUrl?: string;
  context?: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export interface SiteContent {
  meta: {
    title: string;
    description: string;
    skipToContent: string;
  };
  nav: {
    primaryLabel: string;
    homeLabel: string;
    languageLabel: string;
    switchToLight: string;
    switchToDark: string;
    cta: string;
    items: { label: string; href: string }[];
  };
  hero: {
    role: string;
    headingStart: string;
    headingAccent1: string;
    headingMiddle: string;
    headingAccent2: string;
    headingEnd: string;
    summary: string;
    linkedinCta: string;
    githubCta: string;
    trackRecordCta: string;
    globeCaption: string;
    globePause: string;
    globePlay: string;
    globePauseAria: string;
    globePlayAria: string;
  };
  metrics: Metric[];
  workSection: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    privateLabel: string;
    items: CurrentWork[];
  };
  experienceSection: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    currentBadge: string;
    items: ExperienceItem[];
  };
  expertiseSection: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    items: ExpertiseArea[];
  };
  testimonialsSection: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    subtitle: string;
    linkedinLabel: string;
    websiteLabel: string;
    items: Testimonial[];
  };
  educationSection: {
    eyebrow: string;
    heading: string;
    items: EducationItem[];
  };
  contactSection: {
    eyebrow: string;
    headingStart: string;
    headingAccent: string;
    headingEnd: string;
    description: string;
  };
}

export const profile = {
  name: "Andrey Delgado Araya",
  shortName: "Andrey D Araya",
  company: "Obsidiam",
  location: "Costa Rica · UTC-6",
  avatarUrl: "https://avatars.githubusercontent.com/u/160779272?v=4",
  links: {
    linkedin: "https://www.linkedin.com/in/andrey-d-araya/",
    github: "https://github.com/AndreyDAraya",
    obsidiam: "https://www.obsidiam.com",
    mallfeed: "https://mallfeed.com",
    tsAtlas: "https://ts-atlas.com",
  },
};

export const contentByLocale: Record<Locale, SiteContent> = {
  en: {
    meta: {
      title: "Andrey Delgado Araya — Head of Software Engineering",
      description:
        "Andrey Delgado Araya — Head of Software Engineering at Obsidiam, founder of mallfeed and author of ts-atlas.",
      skipToContent: "Skip to main content",
    },
    nav: {
      primaryLabel: "Primary",
      homeLabel: "@AndreyDAraya home",
      languageLabel: "Language",
      switchToLight: "Switch to light theme",
      switchToDark: "Switch to dark theme",
      cta: "Get in touch",
      items: [
        { label: "Work", href: "#work" },
        { label: "Experience", href: "#experience" },
        { label: "Expertise", href: "#expertise" },
        { label: "Testimonials", href: "#testimonials" },
        { label: "Contact", href: "#contact" },
      ],
    },
    hero: {
      role: "Head of Software Engineering",
      headingStart: "Building mission-critical",
      headingAccent1: "software",
      headingMiddle: "&",
      headingAccent2: "platforms",
      headingEnd: "that evolve with emerging tech.",
      summary:
        "Head of Software Engineering at Obsidiam (a Tether portfolio company), leading the architecture of its B2B FX, corporate treasury and OTC liquidity platform — settling BRL, MXN, COP, USD and USDT across banking rails in Brazil, Mexico, Colombia and Argentina. In 10+ years I have shipped banking, fintech and commerce systems, and single-handedly built mallfeed end-to-end on ts-atlas ahead of its January 2027 launch.",
      linkedinCta: "Connect on LinkedIn",
      githubCta: "GitHub",
      trackRecordCta: "Track record",
      globeCaption: "BRL · MXN · COP · USD · USDT Rails",
      globePause: "Pause",
      globePlay: "Play",
      globePauseAria: "Pause globe animation",
      globePlayAria: "Play globe animation",
    },
    metrics: [
      { value: "10+", label: "Years shipping production systems" },
      { value: "$1B+", label: "Cross-border FX & OTC platform volume" },
      { value: "4", label: "LATAM banking corridors (BR · MX · CO · AR)" },
      { value: "99.9%", label: "Uptime on LATAM B2B commerce" },
    ],
    workSection: {
      eyebrow: "01 · Flagship Systems",
      headingStart: "What I'm building",
      headingAccent: "right now",
      subtitle:
        "Production platforms and open-source infrastructure — built for scale, auditability and longevity.",
      privateLabel: "Institutional B2B · Private",
      items: [
        {
          id: "obsidiam",
          label: "Head of Eng",
          name: "Obsidiam",
          title: "Smart FX, OTC & global liquidity ($1B+ volume)",
          description:
            "Leading engineering for a Tether-backed B2B financial platform: firm real-time FX & OTC quotes, same-day (D+0) settlement across PIX, SPEI, wires and USDT, with Fireblocks MPC custody and Global Travel Rule (GTR) at our blockchain core.",
          coreLabel: "Blockchain core",
          coreBadges: [
            { label: "Fireblocks", href: "https://www.fireblocks.com/", icon: "fireblocks" },
            { label: "Global Travel Rule", href: "https://www.globaltravelrule.com/", icon: "gtr" },
          ],
          tags: ["Spring Boot", "Temporal", "FIX", "Cloudflare", "AWS"],
          link: { label: "obsidiam.com", href: "https://www.obsidiam.com" },
        },
        {
          id: "mallfeed",
          label: "Jan 2027",
          name: "mallfeed",
          title: "Costa Rica's largest digital mall",
          description:
            "Social commerce marketplace built single-handedly end-to-end in 5 months on ts-atlas. The Flutter mobile app, merchant portal, admin operations and Cloudflare edge storefront are complete and preparing for public launch in January 2027.",
          tags: ["Flutter", "ts-atlas", "TypeScript", "PostgreSQL", "Cloudflare Workers"],
          link: { label: "mallfeed.com", href: "https://mallfeed.com" },
        },
        {
          id: "ts-atlas",
          label: "Open source",
          name: "ts-atlas",
          title: "A backend architecture for the AI era",
          description:
            "Zero-dependency TypeScript framework built on commands, facts and capabilities so engineers and AI agents compute exact system context — proven by powering all of mallfeed end-to-end by a single engineer in 5 months.",
          tags: ["TypeScript", "Node 24", "PostgreSQL", "OpenAPI 3.1"],
          link: { label: "ts-atlas.com", href: "https://ts-atlas.com" },
        },
      ],
    },
    experienceSection: {
      eyebrow: "02 · Track Record",
      headingStart: "Professional",
      headingAccent: "experience",
      subtitle:
        "10+ years shipping institutional OTC, digital banking, crypto fintech and B2B commerce across Latin America.",
      currentBadge: "Current",
      items: [
        {
          role: "Head of Software Engineering",
          company: "Obsidiam",
          companyUrl: "https://www.obsidiam.com",
          period: "Present",
          location: "Costa Rica · Brazil · Global",
          current: true,
          summary:
            "Returned to Obsidiam (a Tether portfolio company processing $1B+ in cross-border volume) to lead engineering for its institutional B2B FX, corporate treasury and OTC liquidity platform.",
          impact: [
            "Own architecture for real-time firm RFQ quoting, hedge-first OTC execution, programmatic REST APIs & signed webhooks, and automated D+0 reconciliation.",
            "Lead cross-border banking and digital-dollar (USDT) settlement integrations across Brazil (BRL / PIX), Mexico (MXN / SPEI), Colombia (COP), Argentina, and international USD wires.",
            "Direct a distributed platform spanning Java (Spring Boot) with Temporal orchestration, a FIX liquidity bridge, real-time WebSockets, Fireblocks MPC custody and Global Travel Rule (GTR) compliance as our blockchain core, Sumsub KYC/KYB/AML, and Zuplo API gateway across AWS and Cloudflare.",
          ],
          stack: [
            "Fireblocks",
            "Global Travel Rule (GTR)",
            "Java Spring Boot",
            "Temporal",
            "FIX",
            "PIX / SPEI / USD",
            "Cloudflare",
            "AWS",
          ],
          stackLinks: {
            Fireblocks: "https://www.fireblocks.com/",
            "Global Travel Rule (GTR)": "https://www.globaltravelrule.com/",
          },
        },
        {
          role: "Founder & Principal Engineer",
          company: "mallfeed",
          companyUrl: "https://mallfeed.com",
          period: "2026 – Present",
          location: "Costa Rica",
          current: true,
          summary:
            "Single-handedly architecting and building Costa Rica's largest digital mall and social commerce marketplace end-to-end ahead of its January 2027 public launch.",
          impact: [
            "Engineered the entire platform in 5 months on ts-atlas: event-driven TypeScript & PostgreSQL backend, merchant portal, plan & payment administration, and public storefront.",
            "Built the native cross-platform Flutter mobile application for real-time product discovery, store feeds and social shopping.",
            "Deployed an edge-rendered Astro storefront on Cloudflare Workers with dynamic OpenGraph previews for products, stores and posts.",
          ],
          stack: [
            "Flutter",
            "ts-atlas",
            "TypeScript",
            "PostgreSQL",
            "Astro",
            "Cloudflare Workers",
          ],
        },
        {
          role: "Software Engineer",
          company: "Innovation Lab",
          period: "2025",
          location: "Costa Rica",
          summary:
            "Full-stack and automation engineering across client platforms, AI workflows and infrastructure.",
          impact: [
            "Built AI agent workflows and automation pipelines for business operations.",
            "Developed marketplace and enterprise features with Flutter, React and Odoo 19.",
          ],
          stack: ["Flutter", "React", "Odoo 19", "AI Agents"],
        },
        {
          role: "Full-Stack Consultant",
          company: "Independent",
          period: "2024 – 2025",
          location: "LATAM & Caribbean",
          summary:
            "Architecture and delivery for regulated banking, national analytics and Web3 engagements.",
          impact: [
            "Blue Bank (Curaçao): architected and built a digital banking application on AWS, Supabase, Node.js, React and Flutter.",
            "Delivered ATM monitoring and incident reporting covering 70% of Costa Rica's national network.",
            "Built token smart contracts on Avalanche and Ethereum.",
          ],
          stack: ["AWS", "Supabase", "Node.js", "React", "Flutter", "Solidity"],
        },
        {
          role: "Software Engineer",
          company: "Dentify",
          period: "2024 – 2025",
          location: "Costa Rica",
          summary: "Mobile and integration engineering for a dental multi-vendor marketplace.",
          impact: [
            "Built the Flutter app integrated with WooCommerce multi-vendor workflows.",
          ],
          stack: ["Flutter", "WooCommerce"],
        },
        {
          role: "CIO · Senior Full-Stack Developer",
          company: "Bitcode Enterprise",
          companyUrl: "https://bitcode-enterprise.com/",
          period: "2022 – 2025",
          location: "Costa Rica",
          summary:
            "Promoted from Senior Full-Stack Developer to Chief Innovation Officer in 2025.",
          impact: [
            "Led architecture and delivery across 14+ enterprise projects: CRMs, e-commerce and delivery platforms.",
            "Designed microservice backends in Python, Java and Node.js.",
            "As CIO, modernized engineering processes and set AI-assisted delivery standards.",
          ],
          stack: ["Flutter", "Node.js", "Python", "Java", "React", "PostgreSQL"],
        },
        {
          role: "Senior Software Engineer",
          company: "Obsidiam Investment Group",
          period: "2024",
          location: "Remote",
          summary: "Core engineer on a high-security crypto and financial transactions platform.",
          impact: [
            "Built mobile financial workflows in Flutter with Hexagonal Architecture.",
            "Implemented hardened transaction pipelines with Java Spring Boot.",
            "Cut application load time by 35%.",
          ],
          stack: ["Flutter", "Java Spring Boot", "Web3"],
        },
        {
          role: "Senior Flutter & Kotlin Engineer",
          company: "Tul SAS",
          period: "2022 – 2024",
          location: "Remote",
          summary:
            "Mobile and backend engineer for LATAM's largest B2B hardware e-commerce platform.",
          impact: [
            "Built customer and logistics workflows across Android, iOS and Kotlin services.",
            "Created a QR scanning library adopted across warehouse and supply-chain operations.",
            "Contributed to 99.9% platform uptime through security and reliability work.",
          ],
          stack: ["Flutter", "Kotlin"],
        },
      ],
    },
    expertiseSection: {
      eyebrow: "03 · Architecture & Stack",
      headingStart: "What I bring to",
      headingAccent: "production",
      subtitle:
        "Disciplined boundaries, resilient workflows and battle-tested cloud delivery.",
      items: [
        {
          icon: "backend",
          title: "Backend systems",
          description: "Services that stay correct under load, failure and change.",
          items: [
            "Java / Spring Boot",
            "TypeScript / Node.js",
            "Temporal workflows",
            "Event-driven architecture",
            "Hexagonal architecture",
          ],
        },
        {
          icon: "finance",
          title: "Financial infrastructure",
          description: "Cross-border FX, OTC liquidity and custody for corporate treasuries.",
          items: [
            "OTC quoting & D+0 settlement",
            "FIX liquidity protocol",
            "PIX, SPEI, BRL/MXN/COP/USD & USDT",
            "Fireblocks MPC custody & Global Travel Rule (GTR)",
            "KYC/KYB, AML & audit trails",
          ],
        },
        {
          icon: "platform",
          title: "Platforms & cloud",
          description: "Mobile, web and edge delivery for products people use daily.",
          items: [
            "Cloudflare Workers",
            "AWS",
            "PostgreSQL",
            "Flutter",
            "React & Astro",
          ],
        },
      ],
    },
    testimonialsSection: {
      eyebrow: "04 · Endorsements",
      headingStart: "Trusted by",
      headingAccent: "leaders",
      subtitle:
        "Direct feedback from founders and executives I have partnered with in production.",
      linkedinLabel: "LinkedIn",
      websiteLabel: "bitcode-enterprise.com",
      items: [
        {
          id: "luis-diego-quesada",
          quote:
            "Andrey collaborated with Bitcode Enterprise on designing and defining mobile application architectures across multiple projects. Throughout 2025, he led our technology research area, evaluating emerging technologies and solutions to strengthen our engineering capabilities. His technical judgment and research strength make him a professional we continue to rely on for future initiatives.",
          author: "Luis Diego Quesada Chavarría",
          role: "Founder & CEO",
          company: "Bitcode Enterprise",
          companyUrl: "https://bitcode-enterprise.com/",
          authorUrl:
            "https://www.linkedin.com/in/luis-diego-quesada-chavarria-b78b68196/",
          context: "Mobile Architecture & Technology Research · 2022–2025",
        },
      ],
    },
    educationSection: {
      eyebrow: "05 · Foundations",
      heading: "Education",
      items: [
        {
          degree: "B.Sc. Computer Science",
          institution: "Universidad Nacional de Costa Rica",
          year: "2021",
        },
        {
          degree: "Certificate in Computer Applications",
          institution: "Universidad Nacional de Costa Rica",
          year: "2017",
        },
        {
          degree: "Technician in Business Computing",
          institution: "CTP Henry Francois Pittier",
          year: "2015",
        },
      ],
    },
    contactSection: {
      eyebrow: "Contact",
      headingStart: "Let's build something that",
      headingAccent: "holds up",
      headingEnd: "in production.",
      description:
        "Open to conversations about engineering leadership, institutional financial infrastructure and platform architecture.",
    },
  },

  es: {
    meta: {
      title: "Andrey Delgado Araya — Head of Software Engineering",
      description:
        "Andrey Delgado Araya — Head of Software Engineering en Obsidiam, fundador de mallfeed y autor de ts-atlas.",
      skipToContent: "Saltar al contenido principal",
    },
    nav: {
      primaryLabel: "Principal",
      homeLabel: "Inicio de @AndreyDAraya",
      languageLabel: "Idioma",
      switchToLight: "Cambiar a tema claro",
      switchToDark: "Cambiar a tema oscuro",
      cta: "Contacto",
      items: [
        { label: "Proyectos", href: "#work" },
        { label: "Experiencia", href: "#experience" },
        { label: "Especialidad", href: "#expertise" },
        { label: "Testimonios", href: "#testimonials" },
        { label: "Contacto", href: "#contact" },
      ],
    },
    hero: {
      role: "Head of Software Engineering",
      headingStart: "Construyo",
      headingAccent1: "software",
      headingMiddle: "crítico y",
      headingAccent2: "plataformas",
      headingEnd: "que evolucionan con la tecnología.",
      summary:
        "Head of Software Engineering en Obsidiam (empresa del portafolio de Tether), liderando la arquitectura de su plataforma B2B de FX, tesorería corporativa y liquidez OTC — liquidando BRL, MXN, COP, USD y USDT sobre rieles bancarios de Brasil, México, Colombia y Argentina. En más de 10 años he entregado sistemas bancarios, fintech y de comercio, y construí mallfeed de principio a fin sobre ts-atlas rumbo a su lanzamiento en enero de 2027.",
      linkedinCta: "Conectar en LinkedIn",
      githubCta: "GitHub",
      trackRecordCta: "Trayectoria",
      globeCaption: "Rieles BRL · MXN · COP · USD · USDT",
      globePause: "Pausar",
      globePlay: "Reproducir",
      globePauseAria: "Pausar animación del globo",
      globePlayAria: "Reproducir animación del globo",
    },
    metrics: [
      { value: "10+", label: "Años entregando sistemas en producción" },
      { value: "$1B+", label: "Volumen en plataforma FX y OTC transfronteriza" },
      { value: "4", label: "Corredores bancarios en LATAM (BR · MX · CO · AR)" },
      { value: "99.9%", label: "Disponibilidad en comercio B2B en LATAM" },
    ],
    workSection: {
      eyebrow: "01 · Sistemas Principales",
      headingStart: "Lo que estoy construyendo",
      headingAccent: "ahora",
      subtitle:
        "Plataformas en producción e infraestructura open-source — diseñadas para escalar, auditarse y perdurar.",
      privateLabel: "B2B Institucional · Privado",
      items: [
        {
          id: "obsidiam",
          label: "Head of Eng",
          name: "Obsidiam",
          title: "Smart FX, OTC y liquidez global ($1B+ en volumen)",
          description:
            "Liderando la ingeniería de una plataforma financiera B2B respaldada por Tether: cotizaciones FX y OTC firmes en tiempo real, liquidación el mismo día (D+0) vía PIX, SPEI, transferencias y USDT, con custodia MPC en Fireblocks y Global Travel Rule (GTR) como núcleo blockchain.",
          coreLabel: "Núcleo blockchain",
          coreBadges: [
            { label: "Fireblocks", href: "https://www.fireblocks.com/", icon: "fireblocks" },
            { label: "Global Travel Rule", href: "https://www.globaltravelrule.com/", icon: "gtr" },
          ],
          tags: ["Spring Boot", "Temporal", "FIX", "Cloudflare", "AWS"],
          link: { label: "obsidiam.com", href: "https://www.obsidiam.com" },
        },
        {
          id: "mallfeed",
          label: "Ene 2027",
          name: "mallfeed",
          title: "El centro comercial digital más grande de Costa Rica",
          description:
            "Marketplace de comercio social construido de principio a fin por un solo ingeniero en 5 meses sobre ts-atlas. La app móvil en Flutter, el portal de comercios, la operación administrativa y el storefront en Cloudflare Edge están listos rumbo a su lanzamiento público en enero de 2027.",
          tags: ["Flutter", "ts-atlas", "TypeScript", "PostgreSQL", "Cloudflare Workers"],
          link: { label: "mallfeed.com", href: "https://mallfeed.com" },
        },
        {
          id: "ts-atlas",
          label: "Open source",
          name: "ts-atlas",
          title: "Una arquitectura backend para la era de la IA",
          description:
            "Framework TypeScript sin dependencias basado en comandos, hechos y capacidades para que ingenieros y agentes de IA calculen el contexto exacto del sistema — validado impulsando todo mallfeed de extremo a extremo por un solo ingeniero en 5 meses.",
          tags: ["TypeScript", "Node 24", "PostgreSQL", "OpenAPI 3.1"],
          link: { label: "ts-atlas.com", href: "https://ts-atlas.com" },
        },
      ],
    },
    experienceSection: {
      eyebrow: "02 · Trayectoria",
      headingStart: "Experiencia",
      headingAccent: "profesional",
      subtitle:
        "Más de 10 años construyendo OTC institucional, banca digital, fintech cripto y comercio B2B en Latinoamérica.",
      currentBadge: "Actual",
      items: [
        {
          role: "Head of Software Engineering",
          company: "Obsidiam",
          companyUrl: "https://www.obsidiam.com",
          period: "Actualidad",
          location: "Costa Rica · Brasil · Global",
          current: true,
          summary:
            "Regresé a Obsidiam (empresa del portafolio de Tether que procesa más de $1B en volumen transfronterizo) para liderar la ingeniería de su plataforma institucional B2B de FX, tesorería corporativa y liquidez OTC.",
          impact: [
            "Responsable de la arquitectura para cotización RFQ firme en tiempo real, ejecución OTC hedge-first, APIs REST programáticas con webhooks firmados y conciliación automática D+0.",
            "Lidero integraciones bancarias transfronterizas y de liquidación en dólar digital (USDT) en Brasil (BRL / PIX), México (MXN / SPEI), Colombia (COP), Argentina y transferencias internacionales en USD.",
            "Dirijo una plataforma distribuida con Java (Spring Boot) y orquestación en Temporal, puente de liquidez FIX, WebSockets en tiempo real, custodia MPC en Fireblocks y cumplimiento de Global Travel Rule (GTR) como núcleo blockchain, KYC/KYB/AML con Sumsub y API gateway en Zuplo sobre AWS y Cloudflare.",
          ],
          stack: [
            "Fireblocks",
            "Global Travel Rule (GTR)",
            "Java Spring Boot",
            "Temporal",
            "FIX",
            "PIX / SPEI / USD",
            "Cloudflare",
            "AWS",
          ],
          stackLinks: {
            Fireblocks: "https://www.fireblocks.com/",
            "Global Travel Rule (GTR)": "https://www.globaltravelrule.com/",
          },
        },
        {
          role: "Fundador e Ingeniero Principal",
          company: "mallfeed",
          companyUrl: "https://mallfeed.com",
          period: "2026 – Actualidad",
          location: "Costa Rica",
          current: true,
          summary:
            "Arquitectando y construyendo de principio a fin el centro comercial digital y marketplace de comercio social más grande de Costa Rica rumbo a su lanzamiento público en enero de 2027.",
          impact: [
            "Desarrollé la plataforma completa en 5 meses sobre ts-atlas: backend event-driven en TypeScript y PostgreSQL, portal de comercios, administración de planes y pagos, y storefront público.",
            "Construí la aplicación móvil multiplataforma en Flutter para descubrimiento de productos en tiempo real, feeds de tiendas y compras sociales.",
            "Desplegué un storefront en Astro renderizado en el edge sobre Cloudflare Workers con vistas previas OpenGraph dinámicas para productos, tiendas y publicaciones.",
          ],
          stack: [
            "Flutter",
            "ts-atlas",
            "TypeScript",
            "PostgreSQL",
            "Astro",
            "Cloudflare Workers",
          ],
        },
        {
          role: "Ingeniero de Software",
          company: "Innovation Lab",
          period: "2025",
          location: "Costa Rica",
          summary:
            "Ingeniería full-stack y automatización en plataformas de clientes, flujos de IA e infraestructura.",
          impact: [
            "Construí flujos de agentes de IA y pipelines de automatización para operaciones empresariales.",
            "Desarrollé funcionalidades de marketplace y empresariales con Flutter, React y Odoo 19.",
          ],
          stack: ["Flutter", "React", "Odoo 19", "AI Agents"],
        },
        {
          role: "Consultor Full-Stack",
          company: "Independiente",
          period: "2024 – 2025",
          location: "LATAM y Caribe",
          summary:
            "Arquitectura y entrega para banca regulada, analítica nacional y proyectos Web3.",
          impact: [
            "Blue Bank (Curazao): arquitecté y construí una aplicación de banca digital sobre AWS, Supabase, Node.js, React y Flutter.",
            "Entregué monitoreo de cajeros automáticos y reporte de incidentes cubriendo el 70% de la red nacional de Costa Rica.",
            "Desarrollé contratos inteligentes de tokens en Avalanche y Ethereum.",
          ],
          stack: ["AWS", "Supabase", "Node.js", "React", "Flutter", "Solidity"],
        },
        {
          role: "Ingeniero de Software",
          company: "Dentify",
          period: "2024 – 2025",
          location: "Costa Rica",
          summary:
            "Ingeniería móvil e integraciones para un marketplace dental multivendedor.",
          impact: [
            "Construí la aplicación en Flutter integrada con flujos multivendedor de WooCommerce.",
          ],
          stack: ["Flutter", "WooCommerce"],
        },
        {
          role: "CIO · Desarrollador Full-Stack Senior",
          company: "Bitcode Enterprise",
          companyUrl: "https://bitcode-enterprise.com/",
          period: "2022 – 2025",
          location: "Costa Rica",
          summary:
            "Ascendido de Desarrollador Full-Stack Senior a Chief Innovation Officer en 2025.",
          impact: [
            "Lideré la arquitectura y entrega de más de 14 proyectos empresariales: CRMs, e-commerce y plataformas de delivery.",
            "Diseñé backends de microservicios en Python, Java y Node.js.",
            "Como CIO, modernicé los procesos de ingeniería y definí estándares de entrega asistida por IA.",
          ],
          stack: ["Flutter", "Node.js", "Python", "Java", "React", "PostgreSQL"],
        },
        {
          role: "Ingeniero de Software Senior",
          company: "Obsidiam Investment Group",
          period: "2024",
          location: "Remoto",
          summary:
            "Ingeniero núcleo en una plataforma de criptoactivos y transacciones financieras de alta seguridad.",
          impact: [
            "Construí flujos financieros móviles en Flutter con Arquitectura Hexagonal.",
            "Implementé pipelines transaccionales endurecidos con Java Spring Boot.",
            "Reduje el tiempo de carga de la aplicación en un 35%.",
          ],
          stack: ["Flutter", "Java Spring Boot", "Web3"],
        },
        {
          role: "Ingeniero Senior Flutter y Kotlin",
          company: "Tul SAS",
          period: "2022 – 2024",
          location: "Remoto",
          summary:
            "Ingeniero móvil y backend en la mayor plataforma B2B de comercio ferretero de Latinoamérica.",
          impact: [
            "Construí flujos de clientes y logística en Android, iOS y servicios en Kotlin.",
            "Creé una librería de escaneo QR adoptada en operaciones de bodega y cadena de suministro.",
            "Contribuí al 99.9% de disponibilidad de la plataforma mediante mejoras de seguridad y confiabilidad.",
          ],
          stack: ["Flutter", "Kotlin"],
        },
      ],
    },
    expertiseSection: {
      eyebrow: "03 · Arquitectura y Stack",
      headingStart: "Lo que aporto a",
      headingAccent: "producción",
      subtitle:
        "Límites bien definidos, flujos resilientes y entrega en la nube probada en producción.",
      items: [
        {
          icon: "backend",
          title: "Sistemas backend",
          description:
            "Servicios que mantienen su corrección bajo carga, fallos y evolución.",
          items: [
            "Java / Spring Boot",
            "TypeScript / Node.js",
            "Flujos en Temporal",
            "Arquitectura orientada a eventos",
            "Arquitectura hexagonal",
          ],
        },
        {
          icon: "finance",
          title: "Infraestructura financiera",
          description:
            "FX transfronterizo, liquidez OTC y custodia para tesorerías corporativas.",
          items: [
            "Cotización OTC y liquidación D+0",
            "Protocolo de liquidez FIX",
            "PIX, SPEI, BRL/MXN/COP/USD y USDT",
            "Custodia MPC en Fireblocks y Global Travel Rule (GTR)",
            "KYC/KYB, AML y trazabilidad auditable",
          ],
        },
        {
          icon: "platform",
          title: "Plataformas y nube",
          description:
            "Entrega móvil, web y en el edge para productos de uso diario.",
          items: [
            "Cloudflare Workers",
            "AWS",
            "PostgreSQL",
            "Flutter",
            "React y Astro",
          ],
        },
      ],
    },
    testimonialsSection: {
      eyebrow: "04 · Testimonios",
      headingStart: "Respaldo de",
      headingAccent: "líderes",
      subtitle:
        "Referencias directas de fundadores y ejecutivos con los que he trabajado en producción.",
      linkedinLabel: "LinkedIn",
      websiteLabel: "bitcode-enterprise.com",
      items: [
        {
          id: "luis-diego-quesada",
          quote:
            "Andrey colaboró con Bitcode Enterprise en el diseño y definición de arquitecturas para aplicaciones móviles en diversos proyectos. Durante 2025, lideró nuestra área de investigación tecnológica, evaluando nuevas tecnologías y soluciones para fortalecer nuestras capacidades de desarrollo. Su criterio técnico y capacidad de investigación lo convierten en un profesional con el que seguimos contando para futuras iniciativas.",
          author: "Luis Diego Quesada Chavarría",
          role: "Founder & CEO",
          company: "Bitcode Enterprise",
          companyUrl: "https://bitcode-enterprise.com/",
          authorUrl:
            "https://www.linkedin.com/in/luis-diego-quesada-chavarria-b78b68196/",
          context: "Arquitectura Móvil e Investigación Tecnológica · 2022–2025",
        },
      ],
    },
    educationSection: {
      eyebrow: "05 · Formación",
      heading: "Educación",
      items: [
        {
          degree: "Bachillerato en Ingeniería en Sistemas de Información",
          institution: "Universidad Nacional de Costa Rica",
          year: "2021",
        },
        {
          degree: "Diplomado en Programación de Aplicaciones Informáticas",
          institution: "Universidad Nacional de Costa Rica",
          year: "2017",
        },
        {
          degree: "Técnico Medio en Informática Empresarial",
          institution: "CTP Henry Francois Pittier",
          year: "2015",
        },
      ],
    },
    contactSection: {
      eyebrow: "Contacto",
      headingStart: "Construyamos algo que",
      headingAccent: "responda",
      headingEnd: "en producción.",
      description:
        "Disponible para conversar sobre liderazgo de ingeniería, infraestructura financiera institucional y arquitectura de plataformas.",
    },
  },
};

export function getSiteContent(locale: Locale = "en"): SiteContent {
  return contentByLocale[locale];
}
