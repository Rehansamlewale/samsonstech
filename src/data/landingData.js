export const PILLARS = [
  {
    id: 'innovative',
    title: 'Build Innovative Solutions',
    description:
      'We transform complex operational bottlenecks into sleek, resilient software engineered around your exact workflows, compliance rules, and growth targets.',
    metric: '100% Custom Built',
    icon: 'rocket',
  },
  {
    id: 'partnership',
    title: 'Trusted Partnership',
    description:
      'No black boxes or surprise billing. Enjoy transparent sprint demos, direct senior architect access, clean documentation, and full IP ownership.',
    metric: 'Full Source Ownership',
    icon: 'handshake',
  },
  {
    id: 'support',
    title: 'Lifetime Support',
    description:
      'Launch is only chapter one. We provide proactive 24/7 telemetry, security updates, dependency upgrades, and rapid enhancements whenever your business evolves.',
    metric: '24/7 SLA Care',
    icon: 'headset',
  },
  {
    id: 'grow',
    title: 'Grow Together',
    description:
      'As your customer base multiplies and you enter new markets, our modular cloud-native codebases scale effortlessly without costly rewrites.',
    metric: 'Built to Scale ∞',
    icon: 'trending',
  },
];

export const SOLUTION_CATEGORIES = [
  { id: 'all', label: 'All Solutions' },
  { id: 'web', label: 'Web & SaaS' },
  { id: 'enterprise', label: 'Enterprise ERP' },
  { id: 'mobile', label: 'Mobile Apps' },
  { id: 'ai', label: 'AI & Cloud' },
];

export const SOLUTIONS = [
  {
    num: '01',
    category: 'web',
    badge: 'Most Requested',
    title: 'Custom Web & SaaS Platforms',
    description:
      'High-speed, multi-tenant web applications, client portals, and real-time analytics dashboards engineered with clean UX and zero template bloat.',
    bullets: [
      'Role-based access control & SSO auth',
      'Subscription billing & tenant isolation',
      'Sub-second responsive web interfaces',
    ],
  },
  {
    num: '02',
    category: 'enterprise',
    badge: 'Enterprise Core',
    title: 'Bespoke ERP, CRM & Operations Suites',
    description:
      'Replace fragmented spreadsheets and rigid legacy software with unified platforms covering inventory, invoicing, HR, dispatch, and live KPIs.',
    bullets: [
      'Automated approval & billing pipelines',
      'Immutable audit logs & custom rules',
      'Real-time executive reporting suites',
    ],
  },
  {
    num: '03',
    category: 'mobile',
    badge: 'iOS & Android',
    title: 'Native & Cross-Platform Mobile Apps',
    description:
      'Intuitive mobile apps built for consumers, field technicians, and delivery fleets with offline-first sync, biometrics, and instant push telemetry.',
    bullets: [
      'Flutter, React Native, Swift & Kotlin',
      'GPS tracking, QR/NFC & offline cache',
      'End-to-end App Store & Play Store ops',
    ],
  },
  {
    num: '04',
    category: 'ai',
    badge: 'AI & Automation',
    title: 'AI Copilots & Intelligent Workflows',
    description:
      'Embed practical intelligence directly into your operations: private RAG knowledge assistants, document OCR, smart routing, and automated pipelines.',
    bullets: [
      'Private enterprise RAG assistants',
      'Automated invoice & document parsing',
      'Strict zero-leakage data guardrails',
    ],
  },
  {
    num: '05',
    category: 'ai',
    badge: 'Cloud Infra',
    title: 'Cloud Architecture & DevOps',
    description:
      'Resilient AWS, Azure, and GCP environments backed by infrastructure-as-code, automated CI/CD pipelines, container orchestration, and failover.',
    bullets: [
      'Docker, Kubernetes & Terraform IaC',
      'Zero-downtime blue/green releases',
      '24/7 observability & FinOps tuning',
    ],
  },
  {
    num: '06',
    category: 'enterprise',
    badge: 'Modernization',
    title: 'API Engineering & Legacy Migration',
    description:
      'Unify payment gateways, ERPs, banking rails, and third-party services through clean REST/GraphQL APIs, or modernize aging monoliths smoothly.',
    bullets: [
      'Zero-disruption strangler migrations',
      'Event-driven webhooks & microservices',
      'Interactive OpenAPI documentation',
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & System Blueprint',
    duration: 'Week 1',
    description:
      'Deep-dive workshops into your business logic, user roles, edge cases, and integrations to craft a crystal-clear technical architecture and roadmap.',
  },
  {
    step: '02',
    title: 'Interactive UI/UX Prototyping',
    duration: 'Week 2',
    description:
      'High-fidelity clickable prototypes and tailored design systems validated with your team before production engineering sprints begin.',
  },
  {
    step: '03',
    title: 'Agile Sprint Engineering',
    duration: 'Iterative Sprints',
    description:
      'Two-week delivery cycles with live staging builds, automated test coverage, peer code reviews, and continuous security checks.',
  },
  {
    step: '04',
    title: 'Launch & Lifetime Evolution',
    duration: 'Lifetime ∞',
    description:
      'Zero-downtime production launch, team onboarding, live telemetry dashboards, and ongoing SLA-backed enhancements as you grow.',
  },
];

export const INDUSTRIES = {
  fintech: {
    label: 'FinTech & Payments',
    title: 'High-Integrity Financial Platforms & Ledger Systems',
    desc: 'We engineer double-entry ledger cores, automated KYC/AML onboarding flows, reconciliation engines, and real-time payment dashboards built for zero discrepancy.',
    deliverables: [
      'Encrypted transaction & payout APIs',
      'Automated compliance & audit logging',
      'Multi-currency wallet & invoicing portals',
    ],
    standards: [
      'End-to-end encryption & RBAC',
      'Idempotent webhook processing',
      'High-availability failover clusters',
    ],
  },
  healthcare: {
    label: 'Healthcare & MedTech',
    title: 'Secure Patient Portals, Telehealth & Clinical Systems',
    desc: 'Custom EHR/EMR integrations, smart scheduling engines, diagnostic workflows, and encrypted patient communication suites built with strict privacy controls.',
    deliverables: [
      'Telehealth video & triage platforms',
      'HL7 / FHIR interoperability bridges',
      'Lab, pharmacy & billing automation',
    ],
    standards: [
      'HIPAA-aligned data isolation',
      'Immutable clinical audit trails',
      '99.98% high-reliability uptime',
    ],
  },
  logistics: {
    label: 'Logistics & Supply Chain',
    title: 'Real-Time Fleet Dispatch, Warehouse & Tracking Software',
    desc: 'Eliminate blind spots from warehouse floor to final-mile delivery with custom dispatch consoles, barcode/QR mobile apps, and live GPS telemetry.',
    deliverables: [
      'Live fleet & route optimization portals',
      'Offline-capable driver & warehouse apps',
      'Automated customs & manifest generation',
    ],
    standards: [
      'Low-latency WebSocket telemetry',
      'ERP & carrier API synchronization',
      'Automated exception alerts',
    ],
  },
  commerce: {
    label: 'E-Commerce & Retail',
    title: 'Omnichannel Storefronts, Order Engines & Loyalty Suites',
    desc: 'Go beyond cookie-cutter templates with custom headless storefronts, multi-warehouse inventory orchestration, B2B wholesale portals, and POS integrations.',
    deliverables: [
      'Custom B2B & D2C ordering portals',
      'Dynamic pricing & tiered catalog engines',
      'Unified inventory & fulfillment sync',
    ],
    standards: [
      'Sub-second global edge caching',
      'Multi-gateway payment resilience',
      'High-concurrency flash-sale scaling',
    ],
  },
  enterprise: {
    label: 'Manufacturing & B2B SaaS',
    title: 'Bespoke Operations Suites & Multi-Tenant SaaS Products',
    desc: 'From factory-floor IoT dashboards to commercial multi-tenant SaaS products, we turn proprietary industry know-how into scalable software assets.',
    deliverables: [
      'Multi-tenant SaaS core & billing',
      'Production scheduling & QA portals',
      'Executive BI & AI forecasting modules',
    ],
    standards: [
      'Clean modular microservices',
      'Automated CI/CD & test coverage',
      'Full client IP & repo ownership',
    ],
  },
};

export const MARQUEE_ROW_ONE = [
  'React 18',
  'Next.js',
  'TypeScript',
  'Vite',
  'Tailwind CSS',
  'Node.js',
  'Python / FastAPI',
  'Go',
  '.NET Core',
  'GraphQL',
];

export const MARQUEE_ROW_TWO = [
  'Flutter',
  'React Native',
  'Swift (iOS)',
  'Kotlin (Android)',
  'PostgreSQL',
  'Redis',
  'AWS / Azure / GCP',
  'Docker & Kubernetes',
  'Terraform',
  'OpenAI / Private RAG',
];

export const BLUEPRINT_MODULES = [
  {
    id: 'saas',
    name: 'Multi-Tenant SaaS Core',
    stack: 'React + Node.js + PostgreSQL',
    latency: '18ms p95',
    status: 'Production Ready',
    code: [
      'export const tenantRouter = createGateway({',
      '  auth: ["SSO", "RBAC", "JWT-Rotate"],',
      '  isolation: "row-level-security",',
      '  uptimeSLA: "99.98%",',
      '});',
    ],
  },
  {
    id: 'erp',
    name: 'Custom ERP & Workflow Engine',
    stack: 'TypeScript + FastAPI + Redis',
    latency: '24ms p95',
    status: 'Zero Legacy Lock-In',
    code: [
      'await pipeline.automate({',
      '  modules: ["Inventory", "Billing", "Dispatch"],',
      '  auditLog: "immutable-stream",',
      '  ownership: "100% Client IP",',
      '});',
    ],
  },
  {
    id: 'ai',
    name: 'Private AI Copilot & RAG',
    stack: 'Python + VectorDB + Guardrails',
    latency: '310ms stream',
    status: 'Enterprise Isolated',
    code: [
      'const agent = samsonAI.deploy({',
      '  knowledgeBase: "private-vpc-index",',
      '  piiFilter: true,',
      '  support: "Together for a Lifetime ∞",',
      '});',
    ],
  },
];
