import { ArrowUpRight } from 'lucide-react';
import { ServiceId } from '../data/kreeviaData';
import { useLanguage } from '../i18n/LanguageContext';
import { ResilientImage } from './ResilientImage';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onScopeService: (serviceId: ServiceId) => void;
}

export function ServicesSection({ onScopeService }: ServicesSectionProps) {
  const { t } = useLanguage();

  return (
    <section id="services" className="bg-[#0B0B0D] pb-20 lg:pb-32">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Quiet Section Kicker & Intro */}
        <Reveal className="mb-10 flex flex-col justify-between gap-4 lg:mb-12 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
              {t.servicesSection.kicker}
            </p>
            <h2 className="mt-2 text-[clamp(1.75rem,3vw,2.6rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
              {t.servicesSection.heading}
            </h2>
          </div>
          <p className="max-w-[46ch] text-sm leading-relaxed text-zinc-400 sm:text-base">
            {t.servicesSection.intro}
          </p>
        </Reveal>

        {/* Raymanthis-inspired Sculptural Asymmetric Bento Mosaic (rounded-[24px] cards) */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-12">
          {t.servicesSection.items.map((service, idx) => {
            const isWide = service.featured;
            return (
              <Reveal
                key={service.id}
                delay={idx * 0.05}
                className={isWide ? 'sm:col-span-2 lg:col-span-7' : 'lg:col-span-5'}
              >
                <article
                  id={`service-${service.id}`}
                  className="group relative isolate flex h-full min-h-[340px] flex-col justify-between overflow-hidden rounded-[24px] border border-white/[0.08] bg-[#131317] p-6 transition-[transform,border-color,box-shadow,background-color] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FDB415]/40 hover:bg-[#15151A] hover:shadow-[0_22px_48px_-28px_rgba(253,180,21,0.3)] motion-reduce:hover:translate-y-0 sm:p-8 lg:min-h-[390px]"
                >
                  {/* Subtle radial gold border sheen on hover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100 bg-[radial-gradient(520px_circle_at_12%_0%,rgba(253,180,21,0.09),transparent_58%)]"
                  />

                  {/* Edge-faded ambient imagery on wide featured bento cards (Raymanthis Section 5 technique) */}
                  {isWide && service.image && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-y-0 right-0 -z-10 hidden w-[56%] overflow-hidden sm:block"
                    >
                      <div className="kreevia-edge-fade h-full w-full opacity-35 transition-opacity duration-500 group-hover:opacity-50">
                        <ResilientImage
                          src={service.image}
                          alt={service.imageAlt ?? service.title}
                          fallbackTitle={service.title}
                          darkSurface
                          className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-r from-[#131317] via-[#131317]/65 to-transparent" />
                    </div>
                  )}

                  {/* Top Content Block */}
                  <div className={isWide ? 'max-w-[46ch]' : ''}>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-xs font-medium text-[#FDB415] tabular-nums">
                        {service.index}
                      </span>
                      <span className="font-mono text-xs text-zinc-500 tabular-nums">
                        {service.engagementNote}
                      </span>
                    </div>

                    <h3 className="mt-5 text-[clamp(1.5rem,2.4vw,2rem)] font-semibold leading-[1.12] tracking-[-0.025em] text-white">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-[1.68] text-zinc-400 sm:text-[0.95rem]">
                      {service.description}
                    </p>
                  </div>

                  {/* Deliverables List + Bottom Action Bar */}
                  <div className="mt-8 border-t border-white/[0.08] pt-5">
                    <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
                      {service.deliverables.map((item) => (
                        <div
                          key={item}
                          className="flex items-center gap-2 text-xs font-medium text-zinc-300 sm:text-[13px]"
                        >
                          <span aria-hidden="true" className="text-[#FDB415]">
                            ·
                          </span>
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 flex items-center justify-between gap-4">
                      <span className="text-xs text-zinc-500">
                        {t.servicesSection.deliverablesLabel}
                      </span>
                      <button
                        type="button"
                        onClick={() => onScopeService(service.id)}
                        className="inline-flex h-10 items-center gap-2 rounded-full border border-white/[0.14] bg-white/[0.04] pl-4 pr-2 text-xs font-semibold text-white transition-all duration-200 hover:border-[#FDB415] hover:bg-[#FDB415] hover:text-[#0B0B0D] whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <span>
                          {t.servicesSection.scopePrefix} {service.shortTitle}
                        </span>
                        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 transition-colors group-hover:bg-[#0B0B0D]/15">
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </span>
                      </button>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
