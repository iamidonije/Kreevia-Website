import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { ClientPortalDrawer } from './components/ClientPortalDrawer';
import { ContactSection } from './components/ContactSection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FAQAccordion } from './components/FAQAccordion';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { BusinessScale, ProcessSection } from './components/ProcessSection';
import { ScrollProgressBar } from './components/ScrollProgressBar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { WhatsAppChatbot } from './components/WhatsAppChatbot';
import { WorkSection } from './components/WorkSection';
import { ServiceId } from './data/kreeviaData';
import { FirebaseProvider } from './firebase/FirebaseContext';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const SERVICE_QUERY_MAP: Record<string, ServiceId> = {
  'software-development-abuja': 'software',
  software: 'software',
  'ui-ux-product-design-abuja': 'product-design',
  'product-design': 'product-design',
  'ai-automations-workflows-abuja': 'ai-automation',
  'ai-automation': 'ai-automation',
  'design-branding-abuja': 'branding',
  branding: 'branding',
};

function KreeviaAppShell() {
  const { language, t } = useLanguage();
  const [selectedServices, setSelectedServices] = useState<ServiceId[]>(['software']);
  const [businessScale, setBusinessScale] = useState<BusinessScale>('growing');
  const [portalOpen, setPortalOpen] = useState(false);

  // Dynamic canonical URL, og:url, and localized page title sync for SEO across all 6 languages
  useEffect(() => {
    const canonicalUrl = window.location.origin + window.location.pathname;

    let canonicalLink = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.rel = 'canonical';
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.href = canonicalUrl;

    let ogUrlMeta = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrlMeta) {
      ogUrlMeta = document.createElement('meta');
      ogUrlMeta.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrlMeta);
    }
    ogUrlMeta.content = canonicalUrl;

    document.title = t.meta.pageTitle;
  }, [language, t.meta.pageTitle]);

  // Support deep links from sitemap.xml (e.g., /?service=software-development-abuja)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const serviceSlug = params.get('service');
    if (serviceSlug && SERVICE_QUERY_MAP[serviceSlug]) {
      const mapped = SERVICE_QUERY_MAP[serviceSlug];
      setSelectedServices([mapped]);
      window.setTimeout(() => {
        const el = document.getElementById(`service-${mapped}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 150);
    }
  }, []);

  const scrollToContact = useCallback(() => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleService = useCallback((serviceId: ServiceId) => {
    setSelectedServices((current) =>
      current.includes(serviceId)
        ? current.filter((id) => id !== serviceId)
        : [...current, serviceId],
    );
  }, []);

  const handleScopeService = useCallback(
    (serviceId: ServiceId) => {
      setSelectedServices((current) =>
        current.includes(serviceId) ? current : [...current, serviceId],
      );
      scrollToContact();
    },
    [scrollToContact],
  );

  const handleDiscussTrack = useCallback(
    (scale: BusinessScale) => {
      setBusinessScale(scale);
      scrollToContact();
    },
    [scrollToContact],
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#0B0B0D] text-[#F4F4F5]">
        <ScrollProgressBar />
        <Navbar onStartProject={scrollToContact} />
        <main>
          <Hero onScheduleCall={scrollToContact} onSelectService={handleScopeService} />
          <ServicesSection onScopeService={handleScopeService} />
          <ProcessSection
            selectedScale={businessScale}
            onChangeScale={setBusinessScale}
            onDiscussTrack={handleDiscussTrack}
          />
          <WorkSection onStartSimilarProject={handleScopeService} />
          <FAQAccordion onAskQuestion={scrollToContact} />
          <TestimonialsSection onStartProject={scrollToContact} />
          <ContactSection
            selectedServices={selectedServices}
            onToggleService={handleToggleService}
            businessScale={businessScale}
            onChangeScale={setBusinessScale}
            onOpenPortal={() => setPortalOpen(true)}
          />
        </main>
        <Footer onOpenPortal={() => setPortalOpen(true)} />
        <WhatsAppChatbot onScopeService={handleScopeService} />
        <ClientPortalDrawer
          open={portalOpen}
          onClose={() => setPortalOpen(false)}
          onStartNewBrief={scrollToContact}
        />
      </div>
    </MotionConfig>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <LanguageProvider>
        <FirebaseProvider>
          <KreeviaAppShell />
        </FirebaseProvider>
      </LanguageProvider>
    </ErrorBoundary>
  );
}
