import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, Check, Copy, FolderKanban, LogIn } from 'lucide-react';
import { BRAND_CONFIG } from '../config/brand';
import { ServiceId } from '../data/kreeviaData';
import { useFirebase } from '../firebase/FirebaseContext';
import { isQuotaExceededError } from '../firebase/errors';
import { BLUEPRINT_LIMITS, createProjectInquiry } from '../firebase/inquiries';
import { useLanguage } from '../i18n/LanguageContext';
import { BusinessScale } from './ProcessSection';
import { Reveal } from './Reveal';

interface ContactSectionProps {
  selectedServices: ServiceId[];
  onToggleService: (serviceId: ServiceId) => void;
  businessScale: BusinessScale;
  onChangeScale: (scale: BusinessScale) => void;
  onOpenPortal: () => void;
}

interface SubmittedBrief {
  referenceId: string;
  fullName: string;
  email: string;
  organization: string;
  scaleLabel: string;
  services: string[];
  timeline: string;
}

export function ContactSection({
  selectedServices,
  onToggleService,
  businessScale,
  onChangeScale,
  onOpenPortal,
}: ContactSectionProps) {
  const { language, t } = useLanguage();
  const { user, isAdmin, authBusy, authError, signInWithGoogle, clearAuthError } = useFirebase();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [phone, setPhone] = useState('');
  const [timelineIdx, setTimelineIdx] = useState(1);
  const [summary, setSummary] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<SubmittedBrief | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  // Pre-fill contact name & email from Google account if form fields are empty
  useEffect(() => {
    if (!user) return;
    setFullName((current) => current || user.displayName || '');
    setEmail((current) => current || user.email || '');
  }, [user]);

  const selectedTimelineLabel =
    t.contactSection.form.timelineOptions[timelineIdx] ??
    t.contactSection.form.timelineOptions[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_CONFIG.contact.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    clearAuthError();

    const nextErrors: Record<string, string> = {};
    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedSummary = summary.trim();

    if (
      trimmedName.length < BLUEPRINT_LIMITS.fullNameMinLength ||
      trimmedName.length > BLUEPRINT_LIMITS.fullNameMaxLength
    ) {
      nextErrors.fullName = t.contactSection.form.errors.fullName;
    }
    if (
      !trimmedEmail ||
      trimmedEmail.length > BLUEPRINT_LIMITS.emailMaxLength ||
      !BLUEPRINT_LIMITS.emailPattern.test(trimmedEmail)
    ) {
      nextErrors.email = t.contactSection.form.errors.email;
    }
    if (selectedServices.length === 0) {
      nextErrors.services = t.contactSection.form.errors.services;
    }
    if (
      trimmedSummary.length < BLUEPRINT_LIMITS.summaryMinLength ||
      trimmedSummary.length > BLUEPRINT_LIMITS.summaryMaxLength
    ) {
      nextErrors.summary = t.contactSection.form.errors.summary;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setSubmitting(true);

    try {
      let activeUser = user;
      if (!activeUser) {
        activeUser = await signInWithGoogle();
        if (!activeUser) {
          setSubmitting(false);
          return;
        }
      }

      if (!activeUser.emailVerified) {
        setSubmitError('Please use a verified Google account to submit and track your brief.');
        setSubmitting(false);
        return;
      }

      const resolvedOrg = organization.trim() || t.contactSection.form.defaultOrg;
      const referenceId = await createProjectInquiry(activeUser, {
        fullName: trimmedName,
        email: trimmedEmail,
        organization: resolvedOrg,
        phone: phone.trim(),
        businessScale,
        services: selectedServices,
        timeline: selectedTimelineLabel,
        summary: trimmedSummary,
        language,
      });

      setSubmitted({
        referenceId,
        fullName: trimmedName,
        email: trimmedEmail,
        organization: resolvedOrg,
        scaleLabel:
          businessScale === 'growing'
            ? t.contactSection.form.scaleGrowing
            : t.contactSection.form.scaleEnterprise,
        services: t.servicesSection.items
          .filter((s) => selectedServices.includes(s.id))
          .map((s) => s.title),
        timeline: selectedTimelineLabel,
      });
    } catch (error) {
      if (isQuotaExceededError(error)) {
        setSubmitError(
          'Daily database quota has been reached. Quota resets tomorrow, or you can message us directly on WhatsApp.',
        );
      } else {
        setSubmitError(
          'Could not save your project brief to the database right now. Please try again or reach us via WhatsApp.',
        );
      }
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(null);
    setOrganization('');
    setPhone('');
    setSummary('');
    setErrors({});
    setSubmitError(null);
  };

  return (
    <section
      id="contact"
      className="relative isolate border-t border-white/[0.08] bg-[#0B0B0D] pt-20 pb-28 lg:pt-28 lg:pb-36"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 kreevia-studio-radial opacity-70"
      />

      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Monumental Heading + "What happens after you hit send" + Abuja Studio Details */}
          <Reveal className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs font-medium tracking-[0.02em] text-[#FDB415]">
                {t.contactSection.kicker}
              </p>
              <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.06] tracking-[-0.035em] text-white">
                {t.contactSection.heading}
              </h2>
              <p className="mt-4 max-w-[44ch] text-sm leading-[1.7] text-zinc-400 sm:text-base">
                {t.contactSection.intro}
              </p>

              {/* What happens after you hit send */}
              <div className="mt-10 rounded-[24px] border border-white/[0.08] bg-[#131317] p-6">
                <h3 className="text-base font-semibold text-white">
                  {t.contactSection.afterSendHeading}
                </h3>
                <ol className="mt-5 space-y-5">
                  {t.contactSection.afterSendSteps.map((item) => (
                    <li key={item.step} className="flex items-start gap-3.5">
                      <span className="font-mono text-xs font-semibold text-[#FDB415] tabular-nums">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">{item.title}</p>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">{item.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>

                {/* Live Client Portal / Studio Admin Access */}
                <div className="mt-6 border-t border-white/[0.08] pt-5">
                  <button
                    type="button"
                    onClick={onOpenPortal}
                    className="inline-flex items-center gap-2 text-xs font-semibold text-[#FDB415] transition-colors hover:text-[#FFD05C] cursor-pointer"
                  >
                    <FolderKanban className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {user
                        ? isAdmin
                          ? 'Open Kreevia Studio Inbox'
                          : 'View your submitted briefs'
                        : 'Track submitted briefs (Client Portal)'}
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Direct Abuja Studio Contact Details */}
            <div className="mt-10 space-y-5 border-t border-white/[0.08] pt-8 text-sm">
              <div>
                <p className="text-xs text-zinc-500">{t.contactSection.officeLabel}</p>
                <p className="mt-1 font-medium text-white">
                  {BRAND_CONFIG.location.district}, {BRAND_CONFIG.location.country}
                </p>
                <p className="mt-0.5 text-xs text-zinc-400">{t.contactSection.hours}</p>
              </div>

              <div>
                <p className="text-xs text-zinc-500">{t.contactSection.emailLabel}</p>
                <div className="mt-1.5 flex items-center gap-3">
                  <a
                    href={`mailto:${BRAND_CONFIG.contact.email}`}
                    className="font-medium text-white underline decoration-white/25 underline-offset-4 transition-colors hover:decoration-[#FDB415]"
                  >
                    {BRAND_CONFIG.contact.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[32px] items-center gap-1.5 rounded-full border border-white/[0.14] px-3 py-1 text-xs font-medium text-zinc-300 transition-colors hover:border-white/30 hover:text-white cursor-pointer"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#FDB415]" aria-hidden="true" />
                        <span>{t.contactSection.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>{t.contactSection.copy}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <p className="text-xs text-zinc-500">{t.contactSection.phoneLabel}</p>
                <a
                  href={BRAND_CONFIG.contact.phoneHref}
                  className="mt-1 inline-block font-mono text-sm font-medium text-white transition-colors hover:text-[#FDB415] tabular-nums"
                >
                  {BRAND_CONFIG.contact.phone}
                </a>
              </div>
            </div>
          </Reveal>

          {/* Right Column: Sculptural Rounded-Card Firestore-Backed Inquiry Form */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="rounded-[28px] border border-white/[0.1] bg-[#131317] p-6 sm:p-9">
              {submitted ? (
                <div className="space-y-6">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FDB415] text-[#0B0B0D]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-xs font-medium text-[#FDB415]">
                      {t.contactSection.briefReceived} · {submitted.referenceId}
                    </p>
                    <h3 className="mt-2 text-2xl font-semibold text-white">
                      {t.contactSection.thankYouPrefix} {submitted.fullName}.
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                      {t.contactSection.receivedBodyBeforeEmail}{' '}
                      <span className="font-medium text-white">{submitted.email}</span>{' '}
                      {t.contactSection.receivedBodyAfterEmail}
                    </p>
                  </div>

                  <dl className="grid grid-cols-1 gap-4 rounded-2xl border border-white/[0.08] bg-[#0B0B0D] p-5 text-sm sm:grid-cols-2">
                    <div>
                      <dt className="text-xs text-zinc-500">{t.contactSection.orgSummaryLabel}</dt>
                      <dd className="mt-1 font-medium text-white">{submitted.organization}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">
                        {t.contactSection.scaleSummaryLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-white">{submitted.scaleLabel}</dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">
                        {t.contactSection.servicesSummaryLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-white">
                        {submitted.services.join(', ')}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-zinc-500">
                        {t.contactSection.timelineSummaryLabel}
                      </dt>
                      <dd className="mt-1 font-medium text-white">{submitted.timeline}</dd>
                    </div>
                  </dl>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onOpenPortal}
                      className="inline-flex h-11 items-center gap-2 rounded-full bg-[#FDB415] px-5 text-sm font-semibold text-[#0B0B0D] transition-colors hover:bg-[#E5A00D] cursor-pointer"
                    >
                      <FolderKanban className="h-4 w-4" aria-hidden="true" />
                      <span>Track Brief Status</span>
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="inline-flex h-11 items-center rounded-full border border-white/[0.14] px-5 text-sm font-medium text-white transition-colors hover:bg-white/[0.06] cursor-pointer"
                    >
                      {t.contactSection.submitAnother}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Account Status Bar (clean, subtle, non-intrusive) */}
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/[0.08] bg-[#0B0B0D] px-4 py-3 text-xs">
                    {user ? (
                      <>
                        <span className="text-zinc-300">
                          Signed in as <strong className="font-medium text-white">{user.email}</strong>
                        </span>
                        <button
                          type="button"
                          onClick={onOpenPortal}
                          className="font-semibold text-[#FDB415] transition-colors hover:text-[#FFD05C] cursor-pointer"
                        >
                          {isAdmin ? 'Open Studio Inbox' : 'View My Briefs'}
                        </button>
                      </>
                    ) : (
                      <>
                        <span className="text-zinc-400">
                          Sign in with Google to save &amp; track your project brief live.
                        </span>
                        <button
                          type="button"
                          onClick={signInWithGoogle}
                          disabled={authBusy}
                          className="inline-flex items-center gap-1.5 font-semibold text-[#FDB415] transition-colors hover:text-[#FFD05C] cursor-pointer"
                        >
                          <LogIn className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>{authBusy ? 'Signing in...' : 'Sign in with Google'}</span>
                        </button>
                      </>
                    )}
                  </div>

                  {/* Organization Scale Selector */}
                  <div>
                    <span className="block text-xs font-medium text-zinc-300">
                      {t.contactSection.form.scaleLabel}
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {(
                        [
                          { id: 'growing', label: t.contactSection.form.scaleGrowing },
                          { id: 'enterprise', label: t.contactSection.form.scaleEnterprise },
                        ] as const
                      ).map((option) => {
                        const active = businessScale === option.id;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            onClick={() => onChangeScale(option.id)}
                            aria-pressed={active}
                            className={`flex min-h-[46px] items-center justify-center rounded-full border px-4 py-2.5 text-sm font-medium transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'border-[#FDB415] bg-[#FDB415] text-[#0B0B0D]'
                                : 'border-white/[0.12] bg-[#0B0B0D] text-zinc-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Services Multi-Select */}
                  <div>
                    <span className="block text-xs font-medium text-zinc-300">
                      {t.contactSection.form.servicesLabel}{' '}
                      <span className="text-zinc-500">{t.contactSection.form.servicesHint}</span>
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {t.servicesSection.items.map((service) => {
                        const active = selectedServices.includes(service.id);
                        return (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => onToggleService(service.id)}
                            aria-pressed={active}
                            className={`flex min-h-[46px] items-center justify-between gap-2 rounded-2xl border px-4 py-2.5 text-left text-sm font-medium transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'border-[#FDB415] bg-[#FDB415]/12 text-[#FDB415]'
                                : 'border-white/[0.12] bg-[#0B0B0D] text-zinc-300 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            <span className="truncate">{service.title}</span>
                            {active && <Check className="h-4 w-4 shrink-0 text-[#FDB415]" />}
                          </button>
                        );
                      })}
                    </div>
                    {errors.services && (
                      <p role="alert" className="mt-2 text-xs font-medium text-red-400">
                        {errors.services}
                      </p>
                    )}
                  </div>

                  {/* Contact Fields */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="full-name" className="block text-xs font-medium text-zinc-300">
                        {t.contactSection.form.fullNameLabel}
                      </label>
                      <input
                        id="full-name"
                        type="text"
                        maxLength={BLUEPRINT_LIMITS.fullNameMaxLength}
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={t.contactSection.form.fullNamePlaceholder}
                        className="mt-1.5 block min-h-[46px] w-full rounded-2xl border border-white/[0.12] bg-[#0B0B0D] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="work-email" className="block text-xs font-medium text-zinc-300">
                        {t.contactSection.form.emailLabel}
                      </label>
                      <input
                        id="work-email"
                        type="email"
                        maxLength={BLUEPRINT_LIMITS.emailMaxLength}
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={t.contactSection.form.emailPlaceholder}
                        className="mt-1.5 block min-h-[46px] w-full rounded-2xl border border-white/[0.12] bg-[#0B0B0D] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="organization"
                        className="block text-xs font-medium text-zinc-300"
                      >
                        {t.contactSection.form.orgLabel}
                      </label>
                      <input
                        id="organization"
                        type="text"
                        maxLength={BLUEPRINT_LIMITS.organizationMaxLength}
                        value={organization}
                        onChange={(e) => setOrganization(e.target.value)}
                        placeholder={t.contactSection.form.orgPlaceholder}
                        className="mt-1.5 block min-h-[46px] w-full rounded-2xl border border-white/[0.12] bg-[#0B0B0D] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="phone" className="block text-xs font-medium text-zinc-300">
                        {t.contactSection.form.phoneLabel}
                      </label>
                      <input
                        id="phone"
                        type="tel"
                        maxLength={BLUEPRINT_LIMITS.phoneMaxLength}
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+234 915 765 2399"
                        className="mt-1.5 block min-h-[46px] w-full rounded-2xl border border-white/[0.12] bg-[#0B0B0D] px-4 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Timeline Selector */}
                  <div>
                    <span className="block text-xs font-medium text-zinc-300">
                      {t.contactSection.form.timelineLabel}
                    </span>
                    <div className="mt-2.5 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {t.contactSection.form.timelineOptions.map((option, idx) => {
                        const active = timelineIdx === idx;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() => setTimelineIdx(idx)}
                            aria-pressed={active}
                            className={`min-h-[42px] rounded-full border px-3.5 py-2 text-xs font-medium transition-colors duration-150 cursor-pointer ${
                              active
                                ? 'border-[#FDB415] bg-[#FDB415]/14 text-[#FDB415]'
                                : 'border-white/[0.12] bg-[#0B0B0D] text-zinc-400 hover:border-white/25 hover:text-white'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Project Summary */}
                  <div>
                    <label
                      htmlFor="project-summary"
                      className="block text-xs font-medium text-zinc-300"
                    >
                      {t.contactSection.form.summaryLabel}
                    </label>
                    <textarea
                      id="project-summary"
                      rows={4}
                      maxLength={BLUEPRINT_LIMITS.summaryMaxLength}
                      value={summary}
                      onChange={(e) => setSummary(e.target.value)}
                      placeholder={t.contactSection.form.summaryPlaceholder}
                      className="mt-1.5 block w-full resize-y rounded-2xl border border-white/[0.12] bg-[#0B0B0D] px-4 py-3 text-sm leading-relaxed text-white placeholder:text-zinc-500 focus:border-[#FDB415] focus:outline-none"
                    />
                    {errors.summary && (
                      <p role="alert" className="mt-1.5 text-xs font-medium text-red-400">
                        {errors.summary}
                      </p>
                    )}
                  </div>

                  {(submitError || authError) && (
                    <p
                      role="alert"
                      className="rounded-2xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-xs font-medium text-red-300"
                    >
                      {submitError || authError}
                    </p>
                  )}

                  <div className="flex flex-col gap-4 border-t border-white/[0.08] pt-6 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-zinc-500">{t.contactSection.form.ndaNote}</p>
                    <button
                      type="submit"
                      disabled={submitting || authBusy}
                      className="group inline-flex h-12 items-center justify-center gap-3 rounded-full bg-[#FDB415] pl-1.5 pr-6 text-sm font-semibold text-[#0B0B0D] transition-all duration-200 hover:bg-[#E5A00D] active:scale-[0.98] disabled:opacity-60 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B0B0D] text-[#FDB415]">
                        <ArrowRight
                          className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                      <span>
                        {submitting
                          ? 'Saving brief...'
                          : user
                            ? t.contactSection.form.submitBtn
                            : `${t.contactSection.form.submitBtn}`}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
