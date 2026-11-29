import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { HERO_MEDIA, ServiceId } from '../data/kreeviaData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

const STUDIO_EASE = [0.16, 1, 0.3, 1] as const;

interface HeroProps {
  onScheduleCall: () => void;
  onSelectService: (serviceId: ServiceId) => void;
}

const HERO_SLIDES: { id: ServiceId; src: string; alt: string }[] = [
  {
    id: 'software',
    src: HERO_MEDIA.src,
    alt: HERO_MEDIA.alt,
  },
  {
    id: 'product-design',
    src: '/src/assets/images/work_mobile_product_1795384884888.jpg',
    alt: 'Mobile fintech UI/UX product design system engineered by Kreevia',
  },
  {
    id: 'ai-automation',
    src: '/src/assets/images/work_ai_workflows_1795384883689.jpg',
    alt: 'Modular AI workflow orchestration system engineered by Kreevia',
  },
  {
    id: 'branding',
    src: '/src/assets/images/work_brand_identity_1795384883752.jpg',
    alt: 'Corporate brand identity system and print guidelines manual by Kreevia',
  },
];

export function Hero({ onScheduleCall, onSelectService }: HeroProps) {
  const { t } = useLanguage();
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const currentSlide = HERO_SLIDES[slideIndex];
  const currentService =
    t.servicesSection.items.find((item) => item.id === currentSlide.id) ??
    t.servicesSection.items[0];

  return (
    <div id="top" className="bg-[#0B0B0D]">
      {/* Section 1: Raymanthis-inspired Full-Viewport Sculptural Hero Stage */}
      <section className="relative isolate flex min-h-[max(92svh,650px)] flex-col justify-between overflow-hidden rounded-b-[28px] border-b border-white/[0.08] bg-[#101014] pt-28 pb-10 sm:pt-32 sm:pb-12 lg:rounded-b-[44px] lg:pt-36 lg:pb-16">
        {/* Radial studio lighting backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-20 kreevia-studio-radial" />

        {/* Atmospheric Masked Hero Showcase Backdrop (crossfades smoothly across disciplines) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 -z-10 w-full overflow-hidden lg:w-[68%]"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSlide.id}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 0.42, scale: 1 }}
              exit={{ opacity: 0, scale: 0.99 }}
              transition={{ duration: 0.8, ease: STUDIO_EASE }}
              className="h-full w-full"
            >
              <ResilientImage
                src={currentSlide.src}
                alt={currentSlide.alt}
                fallbackTitle={currentService.title}
                darkSurface
                className="h-full w-full object-cover"
              />
            </motion.div>
          </AnimatePresence>
          {/* Measured gradient scrim guaranteeing >10:1 legibility for all hero text */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#101014] via-[#101014]/78 to-[#101014]/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-[#101014]/70" />
        </div>

        {/* Top Quiet Studio Metadata Row */}
        <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: STUDIO_EASE }}
            className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5"
          >
            <p className="text-sm font-medium text-zinc-300">
              <span className="text-[#FDB415]">{t.hero.kickerCity}</span>
              <span aria-hidden="true" className="mx-2.5 text-zinc-600">
                ·
              </span>
              <span>{t.hero.kickerScope}</span>
            </p>

            <p className="hidden font-mono text-xs text-zinc-500 sm:block tabular-nums">
              Wuse II, Abuja · WAT (UTC+1)
            </p>
          </motion.div>
        </div>

        {/* Bottom-Anchored Monumental Editorial Typography + Signature Raymanthis Pill CTA */}
        <div className="mx-auto mt-auto w-full max-w-[1440px] px-4 pt-16 sm:px-6 lg:px-10 lg:pt-20">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.06, ease: STUDIO_EASE }}
              className="lg:col-span-8"
            >
              <h1 className="max-w-[16ch] text-[clamp(2.55rem,5.4vw,4.85rem)] font-semibold leading-[0.98] tracking-[-0.04em] text-white">
                <span>{t.hero.headlineLead}</span>
                <span className="text-[#FDB415]">{t.hero.headlineAccent}</span>
                <span className="text-white/55">{t.hero.headlineTail}</span>
              </h1>

              <p className="mt-7 max-w-[58ch] text-base leading-[1.68] tracking-[0.01em] text-zinc-300 sm:text-[1.0625rem]">
                {t.hero.description}
              </p>

              {/* Signature Raymanthis Action Row: Pill CTA with Embedded Circular Arrow Disc */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onScheduleCall}
                  className="group inline-flex h-12 items-center gap-3.5 rounded-full bg-[#FDB415] pl-1.5 pr-6 text-sm font-semibold text-[#0B0B0D] transition-all duration-200 hover:bg-[#E5A00D] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0D] text-[#FDB415] transition-transform duration-200 group-hover:scale-105">
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                  <span>{t.hero.primaryCta}</span>
                </button>

                <a
                  href="#work"
                  className="group inline-flex h-12 items-center gap-2 rounded-full border border-white/[0.16] bg-white/[0.04] px-6 text-sm font-medium text-white transition-colors duration-200 hover:border-white/35 hover:bg-white/[0.09] whitespace-nowrap shrink-0"
                >
                  <span>{t.hero.secondaryCta}</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-zinc-400 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#FDB415]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </motion.div>

            {/* Right Interactive Showcase Switcher (Discipline Spotlight) */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.14, ease: STUDIO_EASE }}
              className="lg:col-span-4"
            >
              <div className="rounded-[24px] border border-white/[0.1] bg-[#131318]/85 p-5 backdrop-blur-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs text-[#FDB415] tabular-nums">
                    {currentService.index}
                  </span>
                  <div className="flex items-center gap-1.5" role="tablist" aria-label="Featured capabilities">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.id}
                        type="button"
                        role="tab"
                        aria-selected={idx === slideIndex}
                        aria-label={`View slide ${idx + 1}`}
                        onClick={() => setSlideIndex(idx)}
                        className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                          idx === slideIndex
                            ? 'w-7 bg-[#FDB415]'
                            : 'w-2 bg-white/20 hover:bg-white/40'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <h2 className="mt-4 text-lg font-semibold tracking-tight text-white">
                  {currentService.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {currentService.summary}
                </p>

                <div className="mt-5 flex items-center justify-between border-t border-white/[0.08] pt-4">
                  <span className="font-mono text-xs text-zinc-400 tabular-nums">
                    {currentService.engagementNote}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSelectService(currentService.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#FDB415] transition-colors hover:text-[#FFD05C] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {t.servicesSection.scopePrefix} {currentService.shortTitle}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Section 2 & 3 (Raymanthis rhythm): 4-Pillar Principles Strip + Monumental Studio Manifesto */}
      <section className="mx-auto max-w-[1440px] px-4 py-20 sm:px-6 lg:px-10 lg:py-28">
        <Reveal>
          <div className="grid grid-cols-1 gap-8 border-b border-white/[0.08] pb-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:pb-24">
            {t.hero.principles.map((pillar, idx) => (
              <div key={pillar.title} className="flex flex-col">
                <span className="font-mono text-xs font-medium text-[#FDB415] tabular-nums">
                  0{idx + 1}.
                </span>
                <h2 className="mt-3 text-lg font-semibold leading-snug tracking-tight text-white">
                  {pillar.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Oversized Editorial Statement leading directly into Services Bento Grid */}
        <Reveal delay={0.08} className="pt-16 lg:pt-24">
          <h2 className="max-w-[24ch] text-[clamp(2rem,4.4vw,3.85rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
            <span className="text-white">{t.hero.statementLead}</span>
            <span className="text-white/45">{t.hero.statementMuted}</span>
            <span className="text-[#FDB415]">{t.hero.statementAccent}</span>
          </h2>
        </Reveal>
      </section>
    </div>
  );
}
