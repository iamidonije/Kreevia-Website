import {
  CASE_STUDIES,
  ENGAGEMENT_TRACKS,
  FAQ_ITEMS,
  PROCESS_STEPS,
  SERVICES,
  TESTIMONIALS,
} from '../../data/kreeviaData';
import { SiteCopy } from '../types';

export const EN_COPY: SiteCopy = {
  meta: {
    pageTitle: 'Kreevia — Software Development, AI & Design in Abuja',
  },
  nav: {
    services: 'Services',
    work: 'Work',
    process: 'Process',
    faq: 'FAQ',
    about: 'About',
    startProject: 'Start a Project',
    languageMenuLabel: 'Select language',
  },
  hero: {
    kickerCity: 'Abuja, Nigeria',
    kickerScope: 'Software, Product Design, AI & Brand',
    headlineLead: 'Ideas, ',
    headlineAccent: 'engineered to ship',
    headlineTail: ' for ambitious teams.',
    description:
      'Kreevia designs and engineers web platforms, mobile apps, automated AI workflows, and brand identities for growing companies and large-scale enterprises across Nigeria and worldwide.',
    primaryCta: 'Share Your Idea',
    secondaryCta: 'Explore Selected Work',
    practiceNote: 'Serving ambitious startups, SMEs & enterprise teams',
    principles: [
      {
        title: 'Clear strategy before code',
        detail: 'Every project starts with a written architecture plan, clickable prototype, and fixed milestone scope.',
      },
      {
        title: 'Driving measurable growth',
        detail: 'Software, design systems, and workflows built around real operational outcomes—not vanity features.',
      },
      {
        title: 'Engineered for speed & scale',
        detail: 'Fast, resilient web and mobile architectures designed for Nigerian networks and global reliability.',
      },
      {
        title: 'One senior studio team',
        detail: 'Brand, UI/UX, software engineering, and AI automation working side by side under one roof in Abuja.',
      },
    ],
    statementLead: 'We engineer web platforms, mobile apps, and AI systems',
    statementMuted: ' that help your business ',
    statementAccent: 'move decisively faster.',
  },
  servicesSection: {
    kicker: 'Capabilities',
    heading: 'Four core practices under one roof.',
    intro:
      'Instead of coordinating separate freelancers for brand, interface design, software engineering, and automation, Kreevia delivers cohesive systems from a single senior team.',
    deliverablesLabel: 'Key deliverables',
    scopePrefix: 'Scope',
    items: SERVICES,
  },
  workSection: {
    kicker: 'Selected Work',
    heading: 'Measured outcomes across software, design, AI, and brand.',
    statementLead: 'We don’t just ship mockups. ',
    statementAccent: 'Every system in our portfolio is built for real operations — ',
    statementTail: 'inspect the craft and verified numbers yourself.',
    filters: [
      { id: 'all', label: 'All Work' },
      { id: 'software', label: 'Software' },
      { id: 'product-design', label: 'Product Design' },
      { id: 'ai-automation', label: 'AI Workflows' },
      { id: 'branding', label: 'Branding' },
    ],
    readCase: 'Read case',
    caseDetails: 'Case details',
    modal: {
      primaryOutcome: 'Primary measured outcome',
      operationalScale: 'Operational scale',
      challenge: 'The Challenge',
      approach: 'Kreevia’s Approach',
      verifiedImpact: 'Verified Impact',
      scopeDelivered: 'Scope delivered',
      close: 'Close',
      startSimilar: 'Start a similar project',
    },
    cases: CASE_STUDIES,
  },
  processSection: {
    kicker: 'Tailored Engagement',
    heading: 'Structured for growing businesses and large-scale enterprises alike.',
    typicalWindow: 'Typical window',
    dedicatedTeam: 'Dedicated team',
    requestSme: 'Request SME Proposal',
    requestEnterprise: 'Request Enterprise Proposal',
    tracks: ENGAGEMENT_TRACKS,
    howWeWorkKicker: 'How We Work',
    howWeWorkLead: 'Every project runs the same four steps,',
    howWeWorkMuted: ' so you always know ',
    howWeWorkAccent: 'what happens next.',
    howWeWorkSideNote:
      'Web, mobile, AI workflow, or brand identity: the discipline changes, the transparent weekly rhythm does not.',
    outputLabel: 'Output:',
    steps: PROCESS_STEPS,
    aboutKicker: 'About Kreevia',
    aboutHeading: 'Rooted in Abuja, delivering globally.',
    aboutP1:
      'Kreevia is an independent software engineering, product design, AI automation, and branding studio headquartered in Abuja, Nigeria. We partner closely with founders, operations leaders, and corporate teams across Abuja, Lagos, Port Harcourt, and international markets who want reliable execution without agency bloat.',
    aboutP2:
      'Every engagement is led directly by senior designers and engineers—combining deep local understanding of Nigerian commercial infrastructure (payments, mobile connectivity, and regulatory workflows) with disciplined global engineering standards.',
    aboutStats: [
      { title: 'Abuja, FCT', subtitle: 'Studio headquarters & in-person workshops' },
      { title: '4 Disciplines', subtitle: 'Software, UI/UX, AI workflows & branding' },
      { title: 'SME – Enterprise', subtitle: 'Right-sized sprints & dedicated squads' },
    ],
  },
  faqSection: {
    kicker: 'Frequently Asked Questions',
    heading: 'Clear answers on process, pricing, and delivery timelines.',
    intro:
      'We believe great client partnerships begin with transparent expectations—how we scope milestones, structure budgets in NGN or USD, and hand over production systems.',
    filters: [
      { id: 'all', label: 'All Questions' },
      { id: 'process', label: 'Process' },
      { id: 'pricing', label: 'Pricing' },
      { id: 'timelines', label: 'Timelines' },
    ],
    customQuestionTitle: 'Have a specific technical question?',
    customQuestionBody:
      'Share your requirements and our Abuja engineering lead will respond with a tailored estimate.',
    customQuestionCta: 'Request a custom estimate',
    items: FAQ_ITEMS,
  },
  testimonialsSection: {
    kicker: 'Client Feedback',
    heading: 'Trusted by founders and operations leaders across Nigeria.',
    cta: 'Start your project brief',
    measuredResult: 'Measured result',
    deliveredByNote:
      'Delivered by a dedicated Kreevia engineering and product squad operating out of Abuja.',
    items: TESTIMONIALS,
  },
  contactSection: {
    kicker: 'Ready to build?',
    heading: 'Tell us what you are building.',
    intro:
      'Share your goals, timeline, and required services. A senior lead at Kreevia will review your brief and reply within one business day to arrange a discovery call or in-person meeting in Abuja.',
    afterSendHeading: 'What happens after you hit send',
    afterSendSteps: [
      {
        step: '01',
        title: 'Senior technical review (within 24 hrs)',
        detail: 'Our Abuja engineering and design leads read your brief directly—no automated sales scripts.',
      },
      {
        step: '02',
        title: '30-minute discovery session',
        detail: 'We align on goals, constraints, timeline, and whether a sprint or dedicated squad fits best.',
      },
      {
        step: '03',
        title: 'Written scope & fixed milestones',
        detail: 'You receive a clear architecture plan, week-by-week delivery schedule, and NGN or USD quote.',
      },
    ],
    officeLabel: 'Abuja Studio',
    hours: 'Monday – Friday, 8:30 AM – 6:00 PM WAT',
    emailLabel: 'Direct Email',
    copy: 'Copy',
    copied: 'Copied',
    phoneLabel: 'Phone & WhatsApp',
    briefReceived: 'Brief Received',
    thankYouPrefix: 'Thank you,',
    receivedBodyBeforeEmail: 'We have logged your project details and will reach out to',
    receivedBodyAfterEmail:
      'within one business day (WAT) with next steps for a discovery call.',
    orgSummaryLabel: 'Organization',
    scaleSummaryLabel: 'Engagement Scale',
    servicesSummaryLabel: 'Requested Services',
    timelineSummaryLabel: 'Target Timeline',
    submitAnother: 'Submit Another Inquiry',
    form: {
      scaleLabel: 'Organization Scale',
      scaleGrowing: 'Small / Growing Business',
      scaleEnterprise: 'Large-Scale Enterprise',
      servicesLabel: 'Services Needed',
      servicesHint: '(select all that apply)',
      fullNameLabel: 'Full Name *',
      fullNamePlaceholder: 'Amina Bello',
      emailLabel: 'Work Email *',
      emailPlaceholder: 'amina@company.com',
      orgLabel: 'Company / Organization',
      orgPlaceholder: 'Your business name',
      phoneLabel: 'Phone / WhatsApp (optional)',
      timelineLabel: 'Target Start Window',
      timelineOptions: [
        'Immediate (within 2 weeks)',
        '1 – 2 months',
        '3+ months / Flexible',
      ],
      summaryLabel: 'Project Summary *',
      summaryPlaceholder:
        'Briefly describe what you want to build, redesign, automate, or rebrand, and any key goals...',
      ndaNote: 'NDA available upon request prior to technical scoping.',
      submitBtn: 'Send Project Brief',
      defaultOrg: 'Independent / Direct Inquiry',
      errors: {
        fullName: 'Please enter your full name.',
        email: 'Please enter a valid work or personal email address.',
        services: 'Select at least one service area so we can route your brief.',
        summary: 'Please share a brief overview of your project (at least 15 characters).',
      },
    },
  },
  footer: {
    collabHeadline: 'We’ll be glad to collaborate with you.',
    collabCta: 'Get Started',
    tagline: 'Software, Product Design, AI Workflows & Branding',
    links: {
      services: 'Services',
      work: 'Work',
      process: 'Process',
      faq: 'FAQ',
      clients: 'Clients',
      contact: 'Contact',
      sitemap: 'Sitemap',
    },
    rights: 'All rights reserved.',
    privacy: 'Privacy Notice',
    terms: 'Terms of Engagement',
    close: 'Close',
    privacyParagraphs: [
      'Kreevia collects only the contact details and project information you voluntarily submit through our project brief form or direct email correspondence.',
      'We use this information strictly to evaluate your project, prepare proposals, and communicate with your team. We never sell or distribute client inquiry data to third parties.',
      'For data deletion requests, contact hello@kreevia.com.',
    ],
    termsParagraphs: [
      'All software development, UI/UX product design, AI automation, and branding engagements with Kreevia are governed by a signed Master Services Agreement (MSA) and Statement of Work (SOW) specifying deliverables, milestones, and IP ownership.',
      'Upon full payment of agreed milestones, clients receive full ownership of custom deliverables produced specifically for their engagement.',
    ],
  },
  whatsapp: {
    title: 'Kreevia WhatsApp',
    welcome:
      'Hello from Kreevia in Abuja. Ask about software development, UI/UX design, AI workflows, branding, or project pricing—or continue straight to WhatsApp.',
    quickPrompts: [
      'Web or mobile app pricing',
      'AI workflow automation',
      'UI/UX & branding packages',
      'Book an Abuja consultation',
    ],
    placeholder: 'Ask about services, pricing, timelines...',
    continueBtn: 'Continue on WhatsApp',
    openLabel: 'WhatsApp Chat',
    closeLabel: 'Close Chat',
    defaultWhatsappText:
      "Hello Kreevia team, I'd like to discuss a project for my business.",
    contextWhatsappPrefix:
      "Hello Kreevia team, I'm reaching out from your website regarding:",
    replies: {
      pricing:
        'We scope projects around business scale with transparent milestones in NGN or USD. Brand & UI/UX sprints typically take 3–6 weeks, AI workflow pilots 2–6 weeks, and custom web/mobile platforms 6–16 weeks. Would you like to pre-fill a brief or share your scope directly on WhatsApp?',
      ai: 'Our AI Automations team builds document extraction pipelines, WhatsApp/CRM lead routing, automated invoicing, and custom support workflows integrated into your existing tools. Most pilots launch within 2–6 weeks.',
      aiAction: 'Scope AI Workflows in form',
      design:
        'We handle both UI/UX product design (research, interactive Figma prototypes, design systems) and complete brand identities (logos, typography, brand manuals, pitch decks) for startups and enterprise groups.',
      brandingAction: 'Scope Design & Branding',
      productAction: 'Scope UI/UX & Product Design',
      software:
        'Kreevia engineers full-stack web platforms, iOS & Android mobile apps, e-commerce systems, and custom APIs built for both growing SMEs and high-traffic enterprise teams.',
      softwareAction: 'Scope Software Development',
      abuja:
        'Our studio is in Wuse II, Abuja, FCT, Nigeria (Monday – Friday, 8:30 AM – 6:00 PM WAT). We host in-person discovery workshops in Abuja as well as remote calls worldwide. Tap "Continue on WhatsApp" below to pick a time immediately.',
      timeline:
        'Typical delivery windows: Brand identity & UI/UX sprints run 3–8 weeks, AI workflow automations 2–8 weeks, and full web or mobile platforms 6–16 weeks—always with weekly live staging reviews.',
      fallback:
        'Thanks for reaching out to Kreevia. Share a sentence about what you want to build—software, UI/UX design, AI automation, or branding—or tap "Continue on WhatsApp" to speak directly with our Abuja team.',
    },
  },
};
