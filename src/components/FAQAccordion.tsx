import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, Minus, Plus } from 'lucide-react';
import { FaqCategory } from '../data/kreeviaData';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

interface FAQAccordionProps {
  onAskQuestion: () => void;
}

export function FAQAccordion({ onAskQuestion }: FAQAccordionProps) {
  const { t } = useLanguage();
  const [activeCategory, setActiveCategory] = useState<'all' | FaqCategory>('all');
  const [openId, setOpenId] = useState<string | null>(t.faqSection.items[0]?.id ?? null);

  const visibleItems =
    activeCategory === 'all'
      ? t.faqSection.items
      : t.faqSection.items.filter((item) => item.category === activeCategory);

  const handleCategoryChange = (category: 'all' | FaqCategory) => {
    setActiveCategory(category);
    const nextVisible =
      category === 'all'
        ? t.faqSection.items
        : t.faqSection.items.filter((item) => item.category === category);
    if (nextVisible.length > 0 && !nextVisible.some((item) => item.id === openId)) {
      setOpenId(nextVisible[0].id);
    }
  };

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section id="faq" className="border-t border-white/[0.08] bg-[#0B0B0D] py-20 lg:py-28">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Left Sticky Editorial Column */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
                {t.faqSection.kicker}
              </p>
              <h2 className="mt-3 text-[clamp(1.8rem,3.1vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
                {t.faqSection.heading}
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-[1.7] text-zinc-400 sm:text-base">
                {t.faqSection.intro}
              </p>

              {/* Category Filter Buttons */}
              <div
                role="tablist"
                aria-label="Filter FAQ by topic"
                className="mt-7 inline-flex flex-wrap items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#131317] p-1.5"
              >
                {t.faqSection.filters.map((option) => {
                  const isActive = activeCategory === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleCategoryChange(option.id)}
                      className={`rounded-full px-3.5 py-2 text-xs font-medium transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FDB415] text-[#0B0B0D]'
                          : 'text-zinc-400 hover:bg-white/[0.05] hover:text-white'
                      }`}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-10 rounded-[24px] border border-white/[0.08] bg-[#131317] p-6">
              <p className="text-base font-semibold text-white">
                {t.faqSection.customQuestionTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                {t.faqSection.customQuestionBody}
              </p>
              <button
                type="button"
                onClick={onAskQuestion}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#FDB415] transition-colors hover:text-[#FFD05C] cursor-pointer"
              >
                <span>{t.faqSection.customQuestionCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>

          {/* Right Sculptural Accordion List */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="space-y-3">
              {visibleItems.map((item, idx) => {
                const isOpen = openId === item.id;
                const panelId = `faq-panel-${item.id}`;
                const buttonId = `faq-trigger-${item.id}`;

                return (
                  <div
                    key={item.id}
                    className={`overflow-hidden rounded-[22px] border transition-colors duration-200 ${
                      isOpen
                        ? 'border-white/[0.16] bg-[#131317]'
                        : 'border-white/[0.08] bg-[#101014] hover:border-white/[0.14]'
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        className="group flex w-full items-start justify-between gap-4 px-6 py-5 text-left sm:px-7 sm:py-6 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <div className="flex items-center gap-2 text-xs text-zinc-500">
                            <span className="font-mono text-[#FDB415] tabular-nums">
                              0{idx + 1}.
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>{item.categoryLabel}</span>
                          </div>
                          <span className="mt-2 block font-[var(--font-display)] text-base font-semibold leading-snug text-white transition-colors group-hover:text-[#FDB415] sm:text-lg">
                            {item.question}
                          </span>
                        </div>

                        <span
                          aria-hidden="true"
                          className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                            isOpen
                              ? 'border-[#FDB415] bg-[#FDB415] text-[#0B0B0D]'
                              : 'border-white/[0.14] text-zinc-400 group-hover:border-white/30 group-hover:text-white'
                          }`}
                        >
                          {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                        </span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="px-6 pb-6 sm:px-7 sm:pb-7">
                            <p className="max-w-[64ch] border-t border-white/[0.08] pt-4 text-sm leading-[1.72] text-zinc-300 sm:text-[0.95rem]">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
