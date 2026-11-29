import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { CaseStudy, ServiceId } from '../data/kreeviaData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface WorkSectionProps {
  onStartSimilarProject: (serviceId: ServiceId) => void;
}

export function WorkSection({ onStartSimilarProject }: WorkSectionProps) {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState<'all' | ServiceId>('all');
  const [selectedCaseId, setSelectedCaseId] = useState<string | null>(null);

  const visibleCases =
    activeFilter === 'all'
      ? t.workSection.cases
      : t.workSection.cases.filter((item) => item.category === activeFilter);

  const selectedCase: CaseStudy | null = selectedCaseId
    ? t.workSection.cases.find((item) => item.id === selectedCaseId) ?? null
    : null;

  useEffect(() => {
    if (!selectedCase) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedCaseId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCase]);

  const handleStartSimilar = (study: CaseStudy) => {
    setSelectedCaseId(null);
    onStartSimilarProject(study.category);
  };

  return (
    <section id="work" className="bg-[#0B0B0D] py-20 lg:py-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Raymanthis Section 8: Monumental Editorial Portfolio Statement */}
        <Reveal>
          <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
            {t.workSection.kicker}
          </p>
          <h2 className="mt-4 max-w-[26ch] text-[clamp(2rem,4.8vw,4.35rem)] font-semibold leading-[1.02] tracking-[-0.04em]">
            <span className="text-white">{t.workSection.statementLead}</span>
            <span className="text-[#FDB415]">{t.workSection.statementAccent}</span>
            <span className="text-white/55">{t.workSection.statementTail}</span>
          </h2>
        </Reveal>

        {/* Interactive Rounded-Full Filter Tabs */}
        <Reveal delay={0.06} className="mt-10 flex flex-wrap items-center justify-between gap-4 lg:mt-14">
          <div
            role="tablist"
            aria-label="Filter case studies by discipline"
            className="flex flex-wrap items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#131317] p-1.5"
          >
            {t.workSection.filters.map((option) => {
              const isSelected = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveFilter(option.id)}
                  className={`rounded-full px-4 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#FDB415] text-[#0B0B0D]'
                      : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <p className="text-sm text-zinc-500">{t.workSection.heading}</p>
        </Reveal>

        {/* Sculptural Rounded-Card 2-Column Case Study Grid */}
        <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2">
          {visibleCases.map((study, idx) => (
            <Reveal key={study.id} delay={idx * 0.05}>
              <article className="group flex h-full flex-col overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#131317] p-5 transition-colors duration-300 hover:border-white/[0.18] sm:p-6">
                <button
                  type="button"
                  onClick={() => setSelectedCaseId(study.id)}
                  className="block w-full text-left cursor-pointer"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-[18px] bg-[#1A1A20]">
                    <ResilientImage
                      src={study.image}
                      alt={study.imageAlt}
                      fallbackTitle={study.title}
                      darkSurface
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </div>
                </button>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-medium text-zinc-200">{study.categoryLabel}</span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span>{study.sector}</span>
                      <span aria-hidden="true" className="text-zinc-600">
                        ·
                      </span>
                      <span className="font-mono tabular-nums">{study.year}</span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-[#FDB415] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => setSelectedCaseId(study.id)}
                        className="text-left cursor-pointer"
                      >
                        {study.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-[1.65] text-zinc-400">
                      {study.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                    <div>
                      <p className="font-mono text-sm font-semibold text-[#FDB415] tabular-nums">
                        {study.primaryMetric}
                      </p>
                      <p className="mt-0.5 text-xs text-zinc-500">{study.secondaryMetric}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedCaseId(study.id)}
                      className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/[0.14] bg-white/[0.04] px-4 text-xs font-semibold text-white transition-colors duration-200 hover:border-[#FDB415] hover:bg-[#FDB415] hover:text-[#0B0B0D] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>{t.workSection.readCase}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedCase && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md sm:p-6"
            onClick={() => setSelectedCaseId(null)}
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-[28px] border border-white/[0.12] bg-[#131317] shadow-2xl"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/[0.08] bg-[#131317]/95 px-6 py-4 backdrop-blur-md">
                <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                  <span className="font-medium text-white">{selectedCase.client}</span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span>{selectedCase.location}</span>
                  <span aria-hidden="true" className="text-zinc-600">
                    ·
                  </span>
                  <span className="font-mono tabular-nums">{selectedCase.year}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedCaseId(null)}
                  aria-label={t.workSection.modal.close}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-zinc-300 transition-colors hover:bg-white/[0.08] hover:text-white cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="font-mono text-xs font-medium text-[#FDB415]">
                  {selectedCase.categoryLabel}
                </p>
                <h3
                  id="case-modal-title"
                  className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
                >
                  {selectedCase.title}
                </h3>

                <div className="mt-6 aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#1A1A20]">
                  <ResilientImage
                    src={selectedCase.image}
                    alt={selectedCase.imageAlt}
                    fallbackTitle={selectedCase.title}
                    darkSurface
                    className="h-full w-full object-cover"
                  />
                </div>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                    <p className="text-xs text-zinc-500">{t.workSection.modal.primaryOutcome}</p>
                    <p className="mt-1 font-mono text-base font-semibold text-[#FDB415] tabular-nums">
                      {selectedCase.primaryMetric}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5">
                    <p className="text-xs text-zinc-500">{t.workSection.modal.operationalScale}</p>
                    <p className="mt-1 font-mono text-base font-semibold text-white tabular-nums">
                      {selectedCase.secondaryMetric}
                    </p>
                  </div>
                </div>

                <div className="mt-8 space-y-6 text-sm leading-[1.72] text-zinc-300">
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {t.workSection.modal.challenge}
                    </h4>
                    <p className="mt-2">{selectedCase.challenge}</p>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {t.workSection.modal.approach}
                    </h4>
                    <p className="mt-2">{selectedCase.approach}</p>
                  </div>
                  <div>
                    <h4 className="text-base font-semibold text-white">
                      {t.workSection.modal.verifiedImpact}
                    </h4>
                    <ul className="mt-2.5 space-y-2">
                      {selectedCase.outcomes.map((outcome) => (
                        <li key={outcome} className="flex items-start gap-2.5">
                          <span aria-hidden="true" className="mt-0.5 text-[#FDB415]">
                            ·
                          </span>
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="border-t border-white/[0.08] pt-5">
                    <p className="text-xs font-medium text-zinc-500">
                      {t.workSection.modal.scopeDelivered}
                    </p>
                    <p className="mt-1.5 text-sm font-medium text-zinc-200">
                      {selectedCase.deliverables.join('  ·  ')}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.08] pt-6">
                  <button
                    type="button"
                    onClick={() => setSelectedCaseId(null)}
                    className="inline-flex h-11 items-center rounded-full border border-white/[0.14] px-5 text-sm font-medium text-zinc-200 transition-colors hover:bg-white/[0.06] cursor-pointer"
                  >
                    {t.workSection.modal.close}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStartSimilar(selectedCase)}
                    className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-[#FDB415] pl-1.5 pr-5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] cursor-pointer"
                  >
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#0B0B0D] text-[#FDB415]">
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <span>{t.workSection.modal.startSimilar}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
