export interface Metric {
  value: string;
  label: string;
}

export interface CurrentWork {
  id: string;
  label: string;
  name: string;
  title: string;
  description: string;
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
  current?: boolean;
}

export interface ExpertiseArea {
  icon: "backend" | "finance" | "platform";
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  year: string;
}

export const profile = {
  name: "Andrey Delgado Araya",
  shortName: "Andrey D Araya",
  role: "Head of Software Engineering",
  company: "Obsidiam",
  location: "Costa Rica · UTC-6",
  avatarUrl: "https://avatars.githubusercontent.com/u/160779272?v=4",
  headline:
    "I lead engineering for institutional trading infrastructure and build commerce platforms for Latin America.",
  summary:
    "Head of Software Engineering at Obsidiam (a Tether portfolio company), leading the architecture of its B2B FX, corporate treasury and OTC liquidity platform — settling BRL, MXN, COP, USD and USDT across banking rails in Brazil, Mexico, Colombia and Argentina. In 10+ years I have shipped banking, fintech and commerce systems, and single-handedly built mallfeed end-to-end on ts-atlas ahead of its January 2027 launch.",
  links: {
    linkedin: "https://www.linkedin.com/in/andrey-d-araya/",
    github: "https://github.com/AndreyDAraya",
    obsidiam: "https://www.obsidiam.com",
    mallfeed: "https://mallfeed.com",
    tsAtlas: "https://ts-atlas.com",
  },
};

export const metrics: Metric[] = [
  { value: "10+", label: "Years shipping production systems" },
  { value: "$1B+", label: "Cross-border FX & OTC platform volume" },
  { value: "4", label: "LATAM banking corridors (BR · MX · CO · AR)" },
  { value: "99.9%", label: "Uptime on LATAM B2B commerce" },
];

export const currentWork: CurrentWork[] = [
  {
    id: "obsidiam",
    label: "Head of Eng",
    name: "Obsidiam",
    title: "Smart FX, OTC & global liquidity ($1B+ volume)",
    description:
      "Leading engineering for a Tether-backed B2B financial platform: firm real-time FX & OTC quotes, same-day (D+0) settlement across PIX, SPEI, wires and USDT, MPC custody and programmatic APIs.",
    tags: ["Spring Boot", "Temporal", "FIX", "Fireblocks", "Cloudflare", "AWS"],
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
];

export const experience: ExperienceItem[] = [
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
      "Direct a distributed platform spanning Java (Spring Boot) with Temporal orchestration, a FIX liquidity bridge, real-time WebSockets, Fireblocks MPC custody, Sumsub KYC/KYB/AML, and Zuplo API gateway across AWS and Cloudflare.",
    ],
    stack: ["Java Spring Boot", "Temporal", "FIX", "Fireblocks", "PIX / SPEI / USD", "Cloudflare", "AWS"],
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
    stack: ["Flutter", "ts-atlas", "TypeScript", "PostgreSQL", "Astro", "Cloudflare Workers"],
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
    summary: "Mobile and backend engineer for LATAM's largest B2B hardware e-commerce platform.",
    impact: [
      "Built customer and logistics workflows across Android, iOS and Kotlin services.",
      "Created a QR scanning library adopted across warehouse and supply-chain operations.",
      "Contributed to 99.9% platform uptime through security and reliability work.",
    ],
    stack: ["Flutter", "Kotlin"],
  },
];

export const expertise: ExpertiseArea[] = [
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
      "Fireblocks MPC custody",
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
];

export const education: EducationItem[] = [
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
];
