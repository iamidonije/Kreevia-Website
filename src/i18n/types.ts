import {
  CaseStudy,
  EngagementTrack,
  FaqItem,
  ProcessStep,
  ServiceId,
  ServiceItem,
  Testimonial,
} from '../data/kreeviaData';

export type Language = 'en' | 'ha' | 'yo' | 'ig' | 'fr' | 'es';

export interface LanguageOption {
  code: Language;
  shortCode: string;
  nativeName: string;
  englishName: string;
  region: string;
}

export const LANGUAGES: LanguageOption[] = [
  {
    code: 'en',
    shortCode: 'EN',
    nativeName: 'English',
    englishName: 'English',
    region: 'Nigeria & Global',
  },
  {
    code: 'ha',
    shortCode: 'HA',
    nativeName: 'Hausa',
    englishName: 'Hausa',
    region: 'Nigeria',
  },
  {
    code: 'yo',
    shortCode: 'YO',
    nativeName: 'Yorùbá',
    englishName: 'Yoruba',
    region: 'Nigeria',
  },
  {
    code: 'ig',
    shortCode: 'IG',
    nativeName: 'Igbo',
    englishName: 'Igbo',
    region: 'Nigeria',
  },
  {
    code: 'fr',
    shortCode: 'FR',
    nativeName: 'Français',
    englishName: 'French',
    region: 'West Africa & Global',
  },
  {
    code: 'es',
    shortCode: 'ES',
    nativeName: 'Español',
    englishName: 'Spanish',
    region: 'Global',
  },
];

export interface SiteCopy {
  meta: {
    pageTitle: string;
  };
  nav: {
    services: string;
    work: string;
    process: string;
    faq: string;
    about: string;
    startProject: string;
    languageMenuLabel: string;
  };
  hero: {
    kickerCity: string;
    kickerScope: string;
    headlineLead: string;
    headlineAccent: string;
    headlineTail: string;
    description: string;
    primaryCta: string;
    secondaryCta: string;
    practiceNote: string;
    principles: {
      title: string;
      detail: string;
    }[];
    statementLead: string;
    statementMuted: string;
    statementAccent: string;
  };
  servicesSection: {
    kicker: string;
    heading: string;
    intro: string;
    deliverablesLabel: string;
    scopePrefix: string;
    items: ServiceItem[];
  };
  workSection: {
    kicker: string;
    heading: string;
    statementLead: string;
    statementAccent: string;
    statementTail: string;
    filters: { id: 'all' | ServiceId; label: string }[];
    readCase: string;
    caseDetails: string;
    modal: {
      primaryOutcome: string;
      operationalScale: string;
      challenge: string;
      approach: string;
      verifiedImpact: string;
      scopeDelivered: string;
      close: string;
      startSimilar: string;
    };
    cases: CaseStudy[];
  };
  processSection: {
    kicker: string;
    heading: string;
    typicalWindow: string;
    dedicatedTeam: string;
    requestSme: string;
    requestEnterprise: string;
    tracks: Record<'growing' | 'enterprise', EngagementTrack>;
    howWeWorkKicker: string;
    howWeWorkLead: string;
    howWeWorkMuted: string;
    howWeWorkAccent: string;
    howWeWorkSideNote: string;
    outputLabel: string;
    steps: ProcessStep[];
    aboutKicker: string;
    aboutHeading: string;
    aboutP1: string;
    aboutP2: string;
    aboutStats: { title: string; subtitle: string }[];
  };
  faqSection: {
    kicker: string;
    heading: string;
    intro: string;
    filters: { id: 'all' | 'process' | 'pricing' | 'timelines'; label: string }[];
    customQuestionTitle: string;
    customQuestionBody: string;
    customQuestionCta: string;
    items: FaqItem[];
  };
  testimonialsSection: {
    kicker: string;
    heading: string;
    cta: string;
    measuredResult: string;
    deliveredByNote: string;
    items: Testimonial[];
  };
  contactSection: {
    kicker: string;
    heading: string;
    intro: string;
    afterSendHeading: string;
    afterSendSteps: {
      step: string;
      title: string;
      detail: string;
    }[];
    officeLabel: string;
    hours: string;
    emailLabel: string;
    copy: string;
    copied: string;
    phoneLabel: string;
    briefReceived: string;
    thankYouPrefix: string;
    receivedBodyBeforeEmail: string;
    receivedBodyAfterEmail: string;
    orgSummaryLabel: string;
    scaleSummaryLabel: string;
    servicesSummaryLabel: string;
    timelineSummaryLabel: string;
    submitAnother: string;
    form: {
      scaleLabel: string;
      scaleGrowing: string;
      scaleEnterprise: string;
      servicesLabel: string;
      servicesHint: string;
      fullNameLabel: string;
      fullNamePlaceholder: string;
      emailLabel: string;
      emailPlaceholder: string;
      orgLabel: string;
      orgPlaceholder: string;
      phoneLabel: string;
      timelineLabel: string;
      timelineOptions: string[];
      summaryLabel: string;
      summaryPlaceholder: string;
      ndaNote: string;
      submitBtn: string;
      defaultOrg: string;
      errors: {
        fullName: string;
        email: string;
        services: string;
        summary: string;
      };
    };
  };
  footer: {
    collabHeadline: string;
    collabCta: string;
    tagline: string;
    links: {
      services: string;
      work: string;
      process: string;
      faq: string;
      clients: string;
      contact: string;
      sitemap: string;
    };
    rights: string;
    privacy: string;
    terms: string;
    close: string;
    privacyParagraphs: string[];
    termsParagraphs: string[];
  };
  whatsapp: {
    title: string;
    welcome: string;
    quickPrompts: string[];
    placeholder: string;
    continueBtn: string;
    openLabel: string;
    closeLabel: string;
    defaultWhatsappText: string;
    contextWhatsappPrefix: string;
    replies: {
      pricing: string;
      ai: string;
      aiAction: string;
      design: string;
      brandingAction: string;
      productAction: string;
      software: string;
      softwareAction: string;
      abuja: string;
      timeline: string;
      fallback: string;
    };
  };
}
