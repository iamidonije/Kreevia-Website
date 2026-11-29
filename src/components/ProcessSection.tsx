import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

export type BusinessScale = 'growing' | 'enterprise';

interface ProcessSectionProps {
  selectedScale: BusinessScale;
  onChangeScale: (scale: BusinessScale) => void;
  onDiscussTrack: (scale: BusinessScale) => void;
}

const STEP_IMAGES = [
  '/src/assets/images/hero_kreevia_studio_1795384880414.jpg',
  '/src/assets/images/work_mobile_product_1795384884888.jpg',
  '/src/assets/images/work_platform_engineering_1795384881786.jpg',
  '/src/assets/images/work_ai_workflows_1795384883689.jpg',
];

export function ProcessSection({
  selectedScale,
  onChangeScale,
  onDiscussTrack,
}: ProcessSectionProps) {
  const { t } = useLanguage();
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const activeTrack = t.processSection.tracks[selectedScale];

  return (
    <section
      id="process"
      className="rounded-[28px] border-y border-white/[0.08] bg-[#070709] py-20 lg:rounded-[44px] lg:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Raymanthis Section 7: Split Editorial Header */}
        <Reveal>
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
                {t.processSection.howWeWorkKicker}
              </p>
              <h2 className="mt-3 text-[clamp(1.9rem,3.9vw,3.35rem)] font-semibold leading-[1.06] tracking-[-0.035em]">
                <span className="text-white">{t.processSection.howWeWorkLead}</span>
                <span className="text-white/45">{t.processSection.howWeWorkMuted}</span>
                <span className="text-[#FDB415]">{t.processSection.howWeWorkAccent}</span>
              </h2>
            </div>

            <p className="max-w-[36ch] text-sm leading-relaxed text-zinc-400 lg:col-span-4 lg:justify-self-end">
              {t.processSection.howWeWorkSideNote}
            </p>
          </div>
        </Reveal>

        {/* Signature Raymanthis Expanding Horizontal Accordion Panels */}
        <Reveal delay={0.08} className="mt-12 lg:mt-16">
          <ul
            aria-label={t.processSection.howWeWorkKicker}
            className="flex flex-col gap-2.5 lg:h-[520px] lg:flex-row"
          >
            {t.processSection.steps.map((step, idx) => {
              const isActive = activeStepIndex === idx;
              return (
                <li
                  key={step.number}
                  style={{ flexGrow: isActive ? 4.8 : 1 }}
                  className={`relative min-w-0 overflow-hidden rounded-[24px] border transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none lg:basis-0 ${
                    isActive
                      ? 'min-h-[340px] border-white/[0.18] bg-[#131318] lg:min-h-0'
                      : 'min-h-[96px] border-white/[0.08] bg-[#111115] hover:border-white/[0.16] lg:min-h-0'
                  }`}
                >
                  {/* Atmospheric background photography on active panel */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 transition-opacity duration-700 ${
                      isActive ? 'opacity-45' : 'opacity-10'
                    }`}
                  >
                    <ResilientImage
                      src={STEP_IMAGES[idx]}
                      alt={step.title}
                      fallbackTitle={step.title}
                      darkSurface
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/72 to-[#0B0B0D]/35" />
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveStepIndex(idx)}
                    onMouseEnter={() => setActiveStepIndex(idx)}
                    aria-expanded={isActive}
                    className="relative flex h-full w-full flex-col justify-between p-6 text-left sm:p-7 cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span
                        className={`font-mono text-sm font-medium tabular-nums transition-colors ${
                          isActive ? 'text-[#FDB415]' : 'text-zinc-500'
                        }`}
                      >
                        {step.number}
                      </span>
                      {!isActive && (
                        <span className="font-mono text-[11px] text-zinc-500 lg:hidden">
                          +
                        </span>
                      )}
                    </div>

                    <div className="mt-auto">
                      <h3
                        className={`font-[var(--font-display)] font-semibold tracking-tight text-white transition-all duration-300 ${
                          isActive
                            ? 'text-2xl sm:text-3xl'
                            : 'text-lg text-zinc-300 lg:text-xl'
                        }`}
                      >
                        {step.title}
                      </h3>

                      {isActive && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="mt-4 max-w-[46ch]"
                        >
                          <p className="text-sm leading-[1.68] text-zinc-200 sm:text-base">
                            {step.description}
                          </p>
                          <p className="mt-5 border-t border-white/[0.12] pt-4 text-xs font-medium text-zinc-300">
                            <span className="text-[#FDB415]">{t.processSection.outputLabel}</span>{' '}
                            {step.output}
                          </p>
                        </motion.div>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ul>
        </Reveal>

        {/* Engagement Tracks Switcher (SME vs Enterprise) */}
        <Reveal delay={0.1} className="mt-20 lg:mt-28">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
                {t.processSection.kicker}
              </p>
              <h2 className="mt-2.5 text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
                {t.processSection.heading}
              </h2>
            </div>

            {/* Clean Rounded-Full Segmented Control */}
            <div
              role="tablist"
              aria-label="Business engagement scale"
              className="inline-flex w-full rounded-full border border-white/[0.12] bg-[#131317] p-1 sm:w-auto"
            >
              {(['growing', 'enterprise'] as const).map((scale) => {
                const track = t.processSection.tracks[scale];
                const isActive = selectedScale === scale;
                return (
                  <button
                    key={scale}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => onChangeScale(scale)}
                    className={`flex-1 rounded-full px-5 py-2.5 text-sm font-medium transition-colors duration-200 whitespace-nowrap sm:flex-initial cursor-pointer ${
                      isActive
                        ? 'bg-[#FDB415] text-[#0B0B0D]'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {track.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 overflow-hidden rounded-[28px] border border-white/[0.08] bg-[#131317] p-6 sm:p-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedScale}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="grid grid-cols-1 gap-10 lg:grid-cols-12"
              >
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <h3 className="text-2xl font-semibold leading-snug tracking-tight text-white">
                      {activeTrack.headline}
                    </h3>
                    <p className="mt-4 text-sm leading-[1.7] text-zinc-400 sm:text-base">
                      {activeTrack.summary}
                    </p>
                  </div>

                  <div className="mt-8 space-y-5 border-t border-white/[0.08] pt-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-xs text-zinc-500">{t.processSection.typicalWindow}</p>
                        <p className="mt-1 font-mono text-sm font-semibold text-white tabular-nums">
                          {activeTrack.typicalTimeline}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-zinc-500">{t.processSection.dedicatedTeam}</p>
                        <p className="mt-1 text-sm font-medium text-white">
                          {activeTrack.teamStructure}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onDiscussTrack(selectedScale)}
                      className="group inline-flex h-11 items-center gap-3 rounded-full bg-[#FDB415] pl-1.5 pr-5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] whitespace-nowrap cursor-pointer"
                    >
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0B0D] text-[#FDB415]">
                        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
                      </span>
                      <span>
                        {selectedScale === 'growing'
                          ? t.processSection.requestSme
                          : t.processSection.requestEnterprise}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="flex flex-col justify-between divide-y divide-white/[0.08] border-t border-white/[0.08] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
                  {activeTrack.focusAreas.map((area, idx) => (
                    <div key={area.title} className="py-5 first:pt-0 last:pb-0">
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-xs text-[#FDB415] tabular-nums">
                          0{idx + 1}
                        </span>
                        <h4 className="text-base font-semibold text-white">{area.title}</h4>
                      </div>
                      <p className="mt-2 pl-7 text-sm leading-relaxed text-zinc-400">
                        {area.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>

        {/* Studio Anchor (#about) */}
        <Reveal delay={0.12} className="mt-20 border-t border-white/[0.08] pt-16 lg:mt-28 lg:pt-20">
          <div id="about" className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
                {t.processSection.aboutKicker}
              </p>
              <h2 className="mt-2.5 text-[clamp(1.7rem,3vw,2.5rem)] font-semibold leading-[1.12] tracking-[-0.03em] text-white">
                {t.processSection.aboutHeading}
              </h2>
            </div>
            <div className="space-y-4 text-sm leading-[1.72] text-zinc-400 sm:text-base lg:col-span-7">
              <p>{t.processSection.aboutP1}</p>
              <p>{t.processSection.aboutP2}</p>

              <div className="mt-8 grid grid-cols-1 gap-3 pt-4 sm:grid-cols-3">
                {t.processSection.aboutStats.map((stat) => (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#131317] p-5"
                  >
                    <p className="font-[var(--font-display)] text-lg font-semibold text-white">
                      {stat.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">{stat.subtitle}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
