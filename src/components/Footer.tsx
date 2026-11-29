import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { LanguageDropdown } from './LanguageDropdown';

type LegalNotice = 'privacy' | 'terms' | null;

interface FooterProps {
  onOpenPortal: () => void;
}

export function Footer({ onOpenPortal }: FooterProps) {
  const { t } = useLanguage();
  const [notice, setNotice] = useState<LegalNotice>(null);

  useEffect(() => {
    if (!notice) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setNotice(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [notice]);

  return (
    <footer className="relative isolate z-10 -mt-6 overflow-hidden rounded-t-[28px] border-t border-white/[0.1] bg-[#060608] text-white lg:-mt-10 lg:rounded-t-[44px]">
      <div className="mx-auto max-w-[1440px] px-4 pt-16 pb-10 sm:px-6 lg:px-10 lg:pt-24 lg:pb-12">
        {/* Signature Raymanthis Collaboration Hero Block inside Footer */}
        <div className="border-b border-white/[0.08] pb-14 lg:pb-20">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <h2 className="text-[clamp(2rem,4.5vw,4rem)] font-semibold leading-[1.03] tracking-[-0.04em] text-white">
                {t.footer.collabHeadline}
              </h2>
              <a
                href={`mailto:${BRAND_CONFIG.contact.email}`}
                className="mt-4 inline-flex items-center gap-2 font-[var(--font-display)] text-[clamp(1.35rem,2.6vw,2.25rem)] font-medium tracking-tight text-[#FDB415] transition-colors hover:text-[#FFD05C]"
              >
                <span>{BRAND_CONFIG.contact.email}</span>
                <ArrowUpRight className="h-6 w-6" aria-hidden="true" />
              </a>
            </div>

            <a
              href="#contact"
              className="group inline-flex h-12 items-center gap-3.5 self-start rounded-full bg-[#FDB415] pl-1.5 pr-6 text-sm font-semibold text-[#0B0B0D] transition-all duration-200 hover:bg-[#E5A00D] whitespace-nowrap shrink-0 lg:self-auto"
            >
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0D] text-[#FDB415]">
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </span>
              <span>{t.footer.collabCta}</span>
            </a>
          </div>
        </div>

        {/* Multi-Column Studio Directory */}
        <div className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-12">
          {/* Column 1: Brand & Abuja Studio */}
          <div className="lg:col-span-5">
            <a href="#top" aria-label="Kreevia Home" className="inline-flex items-center">
              <BrandLogo variant="primary" size="md" />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400">
              {t.footer.tagline}
            </p>
            <div className="mt-5 space-y-1 text-xs text-zinc-500">
              <p>
                {BRAND_CONFIG.location.district}, {BRAND_CONFIG.location.country} ·{' '}
                <span className="font-mono tabular-nums">{BRAND_CONFIG.location.timezone}</span>
              </p>
              <p>
                <a
                  href={BRAND_CONFIG.contact.phoneHref}
                  className="font-mono text-zinc-300 transition-colors hover:text-[#FDB415] tabular-nums"
                >
                  {BRAND_CONFIG.contact.phone}
                </a>
              </p>
            </div>
          </div>

          {/* Column 2: Services */}
          <div className="lg:col-span-3">
            <p className="font-mono text-xs font-medium text-zinc-500">{t.footer.links.services}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              {t.servicesSection.items.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#service-${service.id}`}
                    className="transition-colors hover:text-white"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Studio Navigation */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-medium text-zinc-500">{t.nav.about}</p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <a href="#work" className="transition-colors hover:text-white">
                  {t.footer.links.work}
                </a>
              </li>
              <li>
                <a href="#process" className="transition-colors hover:text-white">
                  {t.footer.links.process}
                </a>
              </li>
              <li>
                <a href="#faq" className="transition-colors hover:text-white">
                  {t.footer.links.faq}
                </a>
              </li>
              <li>
                <a href="#testimonials" className="transition-colors hover:text-white">
                  {t.footer.links.clients}
                </a>
              </li>
              <li>
                <a href="#contact" className="transition-colors hover:text-white">
                  {t.footer.links.contact}
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Resources & Legal */}
          <div className="lg:col-span-2">
            <p className="font-mono text-xs font-medium text-zinc-500">Resources</p>
            <ul className="mt-4 space-y-2.5 text-sm text-zinc-400">
              <li>
                <button
                  type="button"
                  onClick={onOpenPortal}
                  className="text-[#FDB415] transition-colors hover:text-[#FFD05C] cursor-pointer"
                >
                  Client Portal
                </button>
              </li>
              <li>
                <a
                  href="/sitemap.xml"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-white"
                >
                  {t.footer.links.sitemap}
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setNotice('privacy')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  {t.footer.privacy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setNotice('terms')}
                  className="transition-colors hover:text-white cursor-pointer"
                >
                  {t.footer.terms}
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright & 6-Language Dropdown Mirror */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} Kreevia. {t.footer.rights}
          </p>

          <LanguageDropdown placement="top" align="right" compact />
        </div>
      </div>

      {/* Legal Notice Modal */}
      <AnimatePresence>
        {notice && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="legal-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
            onClick={() => setNotice(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full max-w-lg rounded-[24px] border border-white/[0.12] bg-[#131317] p-6 shadow-2xl sm:p-8"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-white/[0.08] pb-4">
                <h3 id="legal-modal-title" className="text-lg font-semibold text-white">
                  {notice === 'privacy' ? t.footer.privacy : t.footer.terms}
                </h3>
                <button
                  type="button"
                  onClick={() => setNotice(null)}
                  aria-label={t.footer.close}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] text-zinc-400 hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3 text-sm leading-relaxed text-zinc-400">
                {(notice === 'privacy' ? t.footer.privacyParagraphs : t.footer.termsParagraphs).map(
                  (paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ),
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
}
