import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { BrandLogo } from './BrandLogo';
import { LanguageDropdown } from './LanguageDropdown';

interface NavbarProps {
  onStartProject: () => void;
}

export function Navbar({ onStartProject }: NavbarProps) {
  const { t } = useLanguage();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: t.nav.services, href: '#services' },
    { label: t.nav.work, href: '#work' },
    { label: t.nav.process, href: '#process' },
    { label: t.nav.faq, href: '#faq' },
    { label: t.nav.about, href: '#about' },
  ];

  const handleMobileAction = () => {
    setMobileOpen(false);
    onStartProject();
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-3.5 sm:px-6 lg:px-10">
      <div
        className={`mx-auto flex h-14 max-w-[1380px] items-center justify-between gap-6 rounded-full border px-3 pl-5 transition-all duration-300 lg:h-[60px] lg:gap-8 lg:pl-6 ${
          scrolled
            ? 'border-white/[0.14] bg-[#111115]/88 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl'
            : 'border-white/[0.1] bg-[#111115]/68 backdrop-blur-lg'
        }`}
      >
        {/* Zone 1: Single clean Kreevia wordmark lockup */}
        <a
          href="#top"
          aria-label="Kreevia Home"
          className="inline-flex items-center whitespace-nowrap shrink-0"
        >
          <BrandLogo variant="primary" size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary"
          className="hidden items-center gap-1 lg:flex"
        >
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="inline-flex h-10 items-center rounded-full px-4 text-sm font-medium text-zinc-300 transition-colors duration-200 hover:bg-white/[0.06] hover:text-white whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 6-Language Dropdown + Rounded-Full Primary CTA */}
        <div className="hidden items-center gap-2 shrink-0 lg:flex">
          <LanguageDropdown placement="bottom" align="right" />

          <button
            type="button"
            onClick={onStartProject}
            className="group inline-flex h-10 items-center justify-center gap-2 rounded-full bg-[#FDB415] px-5 text-sm font-semibold text-[#0B0B0D] transition-all duration-200 hover:bg-[#E5A00D] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>{t.nav.startProject}</span>
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Mobile Controls: Compact 6-Language Dropdown + Circular Menu Trigger */}
        <div className="flex items-center gap-2 lg:hidden">
          <LanguageDropdown placement="bottom" align="right" compact />

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0B0B0D] transition-transform duration-150 active:scale-95 cursor-pointer"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Floating Mobile Sheet */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-navigation"
            aria-label="Mobile Navigation"
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-2.5 max-w-[1380px] overflow-hidden rounded-[24px] border border-white/[0.12] bg-[#131317]/96 p-5 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)] backdrop-blur-xl lg:hidden"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-4 py-3 font-[var(--font-display)] text-lg font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {item.label}
                </a>
              ))}

              <button
                type="button"
                onClick={handleMobileAction}
                className="mt-3 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#FDB415] px-5 py-3 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] cursor-pointer"
              >
                <span>{t.nav.startProject}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
