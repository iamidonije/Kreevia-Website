export type ServiceId = 'software' | 'product-design' | 'ai-automation' | 'branding';

export interface ServiceItem {
  id: ServiceId;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  description: string;
  deliverables: string[];
  engagementNote: string;
  featured: boolean;
  image?: string;
  imageAlt?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  client: string;
  category: ServiceId;
  categoryLabel: string;
  sector: string;
  location: string;
  year: string;
  primaryMetric: string;
  secondaryMetric: string;
  summary: string;
  challenge: string;
  approach: string;
  outcomes: string[];
  deliverables: string[];
  image: string;
  imageAlt: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  organization: string;
  location: string;
  service: string;
  impactMetric: string;
  featured?: boolean;
}

export type FaqCategory = 'process' | 'pricing' | 'timelines';

export interface FaqItem {
  id: string;
  category: FaqCategory;
  categoryLabel: string;
  question: string;
  answer: string;
}

export interface EngagementTrack {
  id: 'growing' | 'enterprise';
  label: string;
  headline: string;
  summary: string;
  typicalTimeline: string;
  teamStructure: string;
  focusAreas: {
    title: string;
    detail: string;
  }[];
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
  output: string;
}

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_kreevia_studio_1795384880414.jpg',
  alt: 'Kreevia software engineering and design workspace with natural daylight, oak table, laptops, and architectural sketches',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'software',
    index: '01.',
    title: 'Software Development',
    shortTitle: 'Web & Mobile Software',
    summary: 'Web platforms, mobile apps, and custom backend systems engineered for dependable daily operations.',
    description:
      'We architect and ship full-stack web applications, iOS and Android mobile apps, internal operational portals, and API integrations that scale smoothly from your first thousand users to nationwide enterprise traffic.',
    deliverables: [
      'Custom Web Platforms',
      'iOS & Android Mobile Apps',
      'APIs & Cloud Architecture',
      'E-Commerce & Payment Integrations',
    ],
    engagementNote: 'Typical delivery: 6 – 16 weeks',
    featured: true,
    image: '/src/assets/images/work_platform_engineering_1795384881786.jpg',
    imageAlt: 'Laptop and smartphone displaying a custom dark-mode operational analytics web platform and mobile app',
  },
  {
    id: 'product-design',
    index: '02.',
    title: 'UI/UX & Product Design',
    shortTitle: 'UI/UX & Product Design',
    summary: 'Research-backed interfaces, interactive prototypes, and reusable design systems built for clarity.',
    description:
      'Before a single line of production code is written, we map user journeys, test clickable prototypes with real customers, and establish component libraries that keep your web and mobile products consistent.',
    deliverables: [
      'User Research & Flows',
      'Interactive Figma Prototypes',
      'Web & Mobile Interface Design',
      'Scalable Design Systems',
    ],
    engagementNote: 'Typical delivery: 3 – 8 weeks',
    featured: false,
  },
  {
    id: 'branding',
    index: '03.',
    title: 'Design & Branding',
    shortTitle: 'Design & Branding',
    summary: 'Distinctive brand identities, guidelines, and marketing systems that earn immediate commercial trust.',
    description:
      'Whether launching a new venture in Abuja or refreshing an established regional group, we craft complete visual identities—logos, typography, colour systems, stationery, and digital guidelines built to last.',
    deliverables: [
      'Brand Strategy & Positioning',
      'Visual Identity & Logo Systems',
      'Brand Guidelines Manuals',
      'Marketing & Pitch Collateral',
    ],
    engagementNote: 'Typical delivery: 3 – 6 weeks',
    featured: false,
  },
  {
    id: 'ai-automation',
    index: '04.',
    title: 'AI Automations & Workflows',
    shortTitle: 'AI Automations & Workflows',
    summary: 'Practical business process automation, custom AI agents, and CRM/ERP pipelines that eliminate repetitive work.',
    description:
      'We audit your manual bottlenecks—document intake, customer support triage, lead qualification, invoicing, and reporting—and deploy reliable, human-supervised AI workflows integrated directly into your existing tools.',
    deliverables: [
      'Document & Data Extraction',
      'CRM & Operations Orchestration',
      'Custom AI Support Assistants',
      'Automated Reporting Pipelines',
    ],
    engagementNote: 'Typical delivery: 2 – 8 weeks',
    featured: true,
    image: '/src/assets/images/work_ai_workflows_1795384883689.jpg',
    imageAlt: 'Precision modular blocks connected by deep cobalt optical channels representing structured AI automation workflows',
  },
];

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: 'veridian-freight',
    title: 'Veridian Freight & Fleet Platform',
    client: 'Veridian Logistics Group',
    category: 'software',
    categoryLabel: 'Software Development',
    sector: 'Logistics',
    location: 'Abuja & Lagos',
    year: '2026',
    primaryMetric: '-41% dispatch turnaround in 4 months',
    secondaryMetric: '18,400+ monthly shipments tracked',
    summary:
      'Unified web dispatch console and Android driver app replacing spreadsheet scheduling across 14 Nigerian interstate corridors.',
    challenge:
      'Veridian managed fleet assignments, waybills, and delivery confirmations across fragmented WhatsApp threads and Excel sheets, causing delayed reconciliations and lost cargo visibility.',
    approach:
      'Kreevia engineered a real-time web operations portal paired with an offline-capable mobile app for drivers, integrated with automated invoice generation and SMS client tracking updates.',
    outcomes: [
      'Reduced average dispatch assignment time by 41% within 4 months of rollout.',
      'Over 18,400 interstate shipments logged monthly with digital proof of delivery.',
      'Cut end-of-month billing reconciliation from 5 business days to 6 hours.',
    ],
    deliverables: ['Web Operations Portal', 'Android Driver App', 'REST API & Cloud Infrastructure', 'Automated Billing Sync'],
    image: '/src/assets/images/work_platform_engineering_1795384881786.jpg',
    imageAlt: 'Veridian Logistics web dispatch dashboard and companion mobile application on stone desk',
  },
  {
    id: 'zuma-pay-mobile',
    title: 'Zuma Pay Consumer Banking Experience',
    client: 'Zuma Financial Technologies',
    category: 'product-design',
    categoryLabel: 'UI/UX & Product Design',
    sector: 'Fintech',
    location: 'Abuja, Nigeria',
    year: '2026',
    primaryMetric: '+62% onboarding completion in 90 days',
    secondaryMetric: '3.2 min average KYC verification',
    summary:
      'End-to-end mobile product redesign and multi-platform Figma design system for a fast-growing Nigerian personal finance app.',
    challenge:
      'High drop-off during identity verification and cluttered transaction screens led to rising customer support tickets and stalled user activation.',
    approach:
      'We conducted moderated usability sessions with 36 everyday users in Abuja, restructured the 7-step KYC flow into 3 clear stages, and delivered a documented 140-component design system.',
    outcomes: [
      'Increased completed customer registrations by 62% across the first 90 days post-launch.',
      'Shortened median KYC verification time from 11 minutes to 3.2 minutes.',
      'Reduced navigation-related customer support requests by 38%.',
    ],
    deliverables: ['User Research & Testing', 'iOS & Android UI/UX Design', 'Interactive Prototypes', '140-Component Design System'],
    image: '/src/assets/images/work_mobile_product_1795384884888.jpg',
    imageAlt: 'Two modern smartphones displaying the Zuma Pay mobile financial interface on an architectural plinth',
  },
  {
    id: 'aegis-claims-ai',
    title: 'Aegis Automated Claims & Document Triage',
    client: 'Aegis Commercial Assurance',
    category: 'ai-automation',
    categoryLabel: 'AI Automations & Workflows',
    sector: 'Insurance',
    location: 'Abuja, Nigeria',
    year: '2025',
    primaryMetric: '-68% manual review hours in 12 weeks',
    secondaryMetric: '99.1% structured field accuracy',
    summary:
      'AI-powered intake pipeline that reads PDF claims, verifies policy coverage, flags anomalies, and routes approvals to adjusters.',
    challenge:
      'Claims officers spent over 60% of their week manually re-typing policy numbers, receipts, and inspection reports from scanned PDFs into legacy enterprise software.',
    approach:
      'Kreevia built a secure document-extraction and rule-validation workflow with human-in-the-loop verification screens, pushing clean structured records directly into the client CRM and ERP.',
    outcomes: [
      'Eliminated 68% of manual data-entry hours across the claims desk within 12 weeks.',
      'Achieved 99.1% field extraction accuracy across mixed printed and scanned forms.',
      'Reduced standard claim payout turnaround from 9 days to under 48 hours.',
    ],
    deliverables: ['Document Extraction Pipeline', 'Anomaly Detection Rules', 'CRM/ERP Webhook Sync', 'Reviewer Audit Dashboard'],
    image: '/src/assets/images/work_ai_workflows_1795384883689.jpg',
    imageAlt: 'Architectural visualization of the Aegis modular AI document extraction and verification pipeline',
  },
  {
    id: 'arx-spatial-brand',
    title: 'ARX Corporate Identity & Digital Presence',
    client: 'ARX Architecture & Developments',
    category: 'branding',
    categoryLabel: 'Design & Branding',
    sector: 'Real Estate & Architecture',
    location: 'Abuja, Nigeria',
    year: '2025',
    primaryMetric: '3.4× qualified institutional inquiries in 6 months',
    secondaryMetric: '42-page identity & web architecture',
    summary:
      'Complete visual rebrand, print collateral suite, and architectural portfolio web platform for an Abuja development practice.',
    challenge:
      'After expanding from residential commissions into commercial mixed-use developments, ARX needed a refined brand system capable of winning institutional investor confidence.',
    approach:
      'We crafted a disciplined typographic identity anchored in deep cobalt and slate, produced a 42-page physical and digital brand manual, and launched a fast portfolio website.',
    outcomes: [
      'Generated 3.4× more qualified commercial development inquiries over 6 months.',
      'Unified print proposals, site signage, pitch decks, and digital touchpoints.',
      'Cut proposal preparation time in half using modular brand templates.',
    ],
    deliverables: ['Brand Positioning', 'Logo & Grid Identity System', '42-Page Brand Manual', 'Corporate Website'],
    image: '/src/assets/images/work_brand_identity_1795384883752.jpg',
    imageAlt: 'ARX brand guidelines hardcover book, debossed stationery, business cards, and typographic grid specimens',
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'veridian-quote',
    quote:
      'Before Kreevia stepped in, our dispatchers spent every evening reconciling spreadsheets across fourteen interstate routes. Within four months of launching the web console and driver app, turnaround dropped by 41% and our enterprise clients finally have live delivery visibility.',
    author: 'Ibrahim Danjuma',
    role: 'Chief Operating Officer',
    organization: 'Veridian Logistics Group',
    location: 'Abuja, Nigeria',
    service: 'Software Development',
    impactMetric: '-41% dispatch turnaround',
    featured: true,
  },
  {
    id: 'zuma-quote',
    quote:
      'We needed a product partner who understood both Nigerian customer behaviour and international design rigour. Kreevia rebuilt our onboarding from the ground up—completion jumped 62% in ninety days without increasing acquisition spend.',
    author: 'Chidinma Okafor',
    role: 'Head of Product',
    organization: 'Zuma Financial Technologies',
    location: 'Abuja',
    service: 'UI/UX & Product Design',
    impactMetric: '+62% onboarding completion',
  },
  {
    id: 'aegis-quote',
    quote:
      'Our claims desk used to spend four days manually keying scanned policy PDFs into our ERP. Kreevia deployed an AI extraction and verification workflow that cut review hours by 68% while keeping our adjusters in full control of approvals.',
    author: 'Tunde Adeyemi',
    role: 'Director of Operations',
    organization: 'Aegis Commercial Assurance',
    location: 'Lagos & Abuja',
    service: 'AI Automations & Workflows',
    impactMetric: '-68% manual review hours',
  },
  {
    id: 'arx-quote',
    quote:
      'When we moved into large commercial developments, our old branding held back investor conversations. Kreevia built a disciplined identity manual and portfolio site that tripled our qualified institutional inquiries within six months.',
    author: 'Zainab Abdullahi',
    role: 'Managing Partner',
    organization: 'ARX Architecture & Developments',
    location: 'Abuja',
    service: 'Design & Branding',
    impactMetric: '3.4× enterprise inquiries',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'pricing-structure',
    category: 'pricing',
    categoryLabel: 'Pricing',
    question: 'How does Kreevia price projects for small businesses versus enterprises?',
    answer:
      'We offer two transparent structures depending on your stage. For defined scopes—such as brand identities, company websites, MVPs, or single AI workflows—we provide fixed-scope milestone pricing (typically 40% kickoff, 30% staging approval, 30% launch). For large-scale enterprises with evolving roadmaps, we offer dedicated monthly product squads. Invoices can be settled in NGN or USD.',
  },
  {
    id: 'typical-timelines',
    category: 'timelines',
    categoryLabel: 'Timelines',
    question: 'How long does it take to design and launch a typical project?',
    answer:
      'Brand identity systems and focused UI/UX sprints typically take 3 to 6 weeks. Practical AI workflow automations (such as document extraction, CRM routing, or WhatsApp triage) ship in 2 to 8 weeks. Custom web platforms and iOS/Android mobile apps generally run 6 to 16 weeks depending on third-party payment, ERP, or compliance integrations. Every engagement begins with a written week-by-week delivery schedule.',
  },
  {
    id: 'development-process',
    category: 'process',
    categoryLabel: 'Process',
    question: 'What does your development and design workflow look like week to week?',
    answer:
      'We never disappear for months and return with surprises. After our initial discovery workshop, you receive clickable Figma prototypes before engineering begins. Once in development, we share a live staging link every Friday along with a concise progress summary so your stakeholders can test features, request adjustments early, and track every milestone in real time.',
  },
  {
    id: 'ip-ownership',
    category: 'process',
    categoryLabel: 'Process',
    question: 'Do we own 100% of the source code, designs, and brand assets?',
    answer:
      'Yes. Upon completion of agreed milestones, your organization receives full intellectual property ownership—including Git repositories, Figma design files, print-ready brand manuals, cloud infrastructure documentation, and workflow templates. We build with mainstream, well-documented technologies so you are never locked into a proprietary platform.',
  },
  {
    id: 'ai-integration-safety',
    category: 'process',
    categoryLabel: 'Process',
    question: 'Can you automate workflows inside tools we already use without disrupting staff?',
    answer:
      'Yes. We design AI automations to plug directly into your existing stack—WhatsApp Business, email, HubSpot, Zoho, Paystack, spreadsheets, or custom ERPs. Sensitive operations include human-in-the-loop review queues, role permissions, and clear audit logs so your team stays in control while eliminating repetitive manual entry.',
  },
  {
    id: 'starting-budget',
    category: 'pricing',
    categoryLabel: 'Pricing',
    question: 'Can we start with a smaller discovery or pilot phase before committing to a full build?',
    answer:
      'Absolutely. Many SME and enterprise clients begin with a focused 2-week Discovery & Prototyping sprint or a single-department AI workflow pilot. This gives your leadership team a validated clickable prototype, technical architecture plan, and exact build budget before committing capital to full-scale engineering.',
  },
  {
    id: 'remote-and-abuja',
    category: 'timelines',
    categoryLabel: 'Timelines',
    question: 'Do we need to be located in Abuja to work with Kreevia?',
    answer:
      'No. While our studio is headquartered in Wuse II, Abuja—and we welcome local clients for in-person strategy sessions and workshops—we work smoothly with teams in Lagos, Port Harcourt, the UK, Europe, and North America across WAT (UTC+1) with overlapping collaboration hours.',
  },
];

export const ENGAGEMENT_TRACKS: Record<'growing' | 'enterprise', EngagementTrack> = {
  growing: {
    id: 'growing',
    label: 'Small & Growing Businesses',
    headline: 'Focused sprints built to get your business to market cleanly and affordably.',
    summary:
      'Designed for founders, SMEs, and regional startups that need senior engineering, sharp branding, or time-saving AI automations without enterprise overhead.',
    typicalTimeline: '3 – 8 weeks',
    teamStructure: '2 – 3 senior specialists (Design + Engineering)',
    focusAreas: [
      {
        title: 'Launch-Ready Web & Mobile MVPs',
        detail: 'Lean, maintainable software scoped around your core revenue workflows so you can ship quickly and iterate safely.',
      },
      {
        title: 'Foundational Brand & Identity Kits',
        detail: 'Complete logo systems, brand guidelines, pitch decks, and high-converting company websites that command immediate credibility.',
      },
      {
        title: 'Practical Operations Automation',
        detail: 'Automated WhatsApp/email lead capture, invoice workflows, and AI customer triage that save your team 15+ hours every week.',
      },
    ],
  },
  enterprise: {
    id: 'enterprise',
    label: 'Large-Scale Enterprises',
    headline: 'Dedicated architecture, security discipline, and multi-department delivery.',
    summary:
      'Structured for established corporations, financial institutions, and multi-branch organisations modernising legacy software, design systems, and operational pipelines.',
    typicalTimeline: '8 – 24+ weeks',
    teamStructure: 'Dedicated cross-functional squad + Technical Lead',
    focusAreas: [
      {
        title: 'Mission-Critical Platforms & Integrations',
        detail: 'High-availability web portals, mobile ecosystems, ERP/CRM connectors, role-based access control, and full technical documentation.',
      },
      {
        title: 'Multi-Product Design Systems',
        detail: 'Audited UX research, WCAG-compliant component libraries, and governance standards shared across internal engineering teams.',
      },
      {
        title: 'Enterprise AI Workflow Orchestration',
        detail: 'Private document processing, compliance-ready audit trails, human-in-the-loop approval queues, and measurable SLA tracking.',
      },
    ],
  },
};

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01.',
    title: 'Discovery & Scope',
    description:
      'We start with a structured working session in Abuja or remotely to audit your business goals, technical constraints, and measurable success metrics.',
    output: 'Written architecture brief, fixed timeline & clear budget',
  },
  {
    number: '02.',
    title: 'Design & Prototyping',
    description:
      'We define the brand language, user flows, and high-fidelity interactive prototypes so stakeholders can validate every screen before development.',
    output: 'Approved Figma prototype & visual identity system',
  },
  {
    number: '03.',
    title: 'Engineering & Automation',
    description:
      'Our engineers build in transparent weekly milestones—shipping tested web platforms, mobile apps, and AI workflows to a live staging environment.',
    output: 'Weekly staging builds, automated tests & API integrations',
  },
  {
    number: '04.',
    title: 'Launch & Ongoing Care',
    description:
      'We handle production deployment, staff handover training, performance monitoring, and optional retainer support as your business grows.',
    output: 'Production launch, documentation & post-launch SLA',
  },
];
