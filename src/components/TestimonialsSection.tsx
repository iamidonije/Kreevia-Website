import { ArrowUpRight } from 'lucide-react';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './Reveal';

interface TestimonialsSectionProps {
  onStartProject: () => void;
}

export function TestimonialsSection({ onStartProject }: TestimonialsSectionProps) {
  const { t } = useLanguage();
  const featured =
    t.testimonialsSection.items.find((item) => item.featured) ??
    t.testimonialsSection.items[0];
  const secondary = t.testimonialsSection.items.filter((item) => item.id !== featured.id);

  return (
    <section
      id="testimonials"
      className="border-t border-white/[0.08] bg-[#070709] py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
                {t.testimonialsSection.kicker}
              </p>
              <h2 className="mt-2.5 text-[clamp(1.8rem,3.1vw,2.75rem)] font-semibold leading-[1.1] tracking-[-0.03em] text-white">
                {t.testimonialsSection.heading}
              </h2>
            </div>

            <button
              type="button"
              onClick={onStartProject}
              className="inline-flex h-11 items-center gap-2 self-start rounded-full border border-white/[0.14] bg-white/[0.04] px-5 text-sm font-semibold text-white transition-colors duration-200 hover:border-[#FDB415] hover:bg-[#FDB415] hover:text-[#0B0B0D] whitespace-nowrap shrink-0 lg:self-auto cursor-pointer"
            >
              <span>{t.testimonialsSection.cta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </Reveal>

        {/* Featured Lead Testimonial Card */}
        <Reveal delay={0.06} className="mt-10 lg:mt-12">
          <figure className="grid grid-cols-1 gap-8 rounded-[28px] border border-white/[0.08] bg-[#131317] p-7 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-8">
              <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                <span className="font-medium text-white">{featured.organization}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>{featured.service}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>{featured.location}</span>
              </div>

              <blockquote className="mt-5 font-[var(--font-display)] text-xl font-medium leading-[1.38] tracking-tight text-white sm:text-2xl lg:text-[1.65rem]">
                “{featured.quote}”
              </blockquote>

              <figcaption className="mt-6 flex flex-wrap items-center gap-2 text-sm text-zinc-400">
                <span className="font-semibold text-white">{featured.author}</span>
                <span aria-hidden="true" className="text-zinc-600">
                  ·
                </span>
                <span>{featured.role}</span>
              </figcaption>
            </div>

            <div className="flex flex-col justify-between border-t border-white/[0.08] pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <p className="font-mono text-xs text-zinc-500">
                {t.testimonialsSection.measuredResult}
              </p>
              <p className="mt-2 font-[var(--font-display)] text-2xl font-semibold tracking-tight text-[#FDB415] tabular-nums sm:text-3xl">
                {featured.impactMetric}
              </p>
              <p className="mt-4 text-xs leading-relaxed text-zinc-400">
                {t.testimonialsSection.deliveredByNote}
              </p>
            </div>
          </figure>
        </Reveal>

        {/* Supporting Client Feedback Grid */}
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {secondary.map((item, idx) => (
            <Reveal key={item.id} delay={0.1 + idx * 0.05}>
              <figure className="flex h-full flex-col justify-between rounded-[24px] border border-white/[0.08] bg-[#131317] p-6 transition-colors duration-200 hover:border-white/[0.16] sm:p-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                    <span className="font-medium text-zinc-300">{item.service}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location}</span>
                  </div>

                  <blockquote className="mt-4 text-sm leading-[1.72] text-zinc-300 sm:text-[0.95rem]">
                    “{item.quote}”
                  </blockquote>
                </div>

                <figcaption className="mt-6 border-t border-white/[0.08] pt-5">
                  <p className="font-mono text-xs font-semibold text-[#FDB415] tabular-nums">
                    {item.impactMetric}
                  </p>
                  <p className="mt-2 text-sm font-semibold text-white">{item.author}</p>
                  <p className="text-xs text-zinc-500">
                    {item.role} · {item.organization}
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
