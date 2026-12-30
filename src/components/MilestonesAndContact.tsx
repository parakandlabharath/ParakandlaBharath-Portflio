import { useRef, useState, type FormEvent } from 'react';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Plus,
} from 'lucide-react';
import {
  CERTIFICATIONS,
  FAQS,
  MILESTONES,
  PROFILE,
} from '../data/portfolioData';
import { usePrefersReducedMotion, useScrollProgress } from '../hooks/useScrollMotion';
import {
  buildMailtoHref,
  validateContactForm,
  type ContactFormValues,
} from '../utils/portfolioLogic';
import { Reveal } from './Reveal';

interface MilestonesAndContactProps {
  onOpenResume: () => void;
}

export function MilestonesAndContact({ onOpenResume }: MilestonesAndContactProps) {
  const milestonesRef = useRef<HTMLDivElement>(null);
  const milestonesProgress = useScrollProgress(milestonesRef);
  const reducedMotion = usePrefersReducedMotion();
  const centerOffset = reducedMotion ? 0 : (milestonesProgress - 0.5) * -28;
  const [openAccordionId, setOpenAccordionId] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [formValues, setFormValues] = useState<ContactFormValues>({
    name: '',
    email: '',
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormValues, string>>>({});
  const [submittedHref, setSubmittedHref] = useState<string | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContactForm(formValues);
    setErrors(result.errors);
    if (!result.valid) {
      setSubmittedHref(null);
      return;
    }
    const href = buildMailtoHref(PROFILE.email, formValues);
    setSubmittedHref(href);
  };

  const handleScrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Vibrant 3-Column Bento Milestones Band mirroring Salient White / Cobalt / Yellow cards */}
      <section id="experience" className="bg-white py-12 text-[#0A0A0A] lg:py-16">
        <div className="mx-auto max-w-[1320px] px-6 lg:px-10">
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#0A0A0A] sm:text-4xl [text-wrap:balance]">
              Experience &amp; credentials
            </h2>
            <p className="mt-2.5 text-[15px] leading-[1.55] text-neutral-600">
              Internship, B.Tech CSE, leadership, and five verified certifications.
            </p>
          </Reveal>

          <div ref={milestonesRef} className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-3">
            {MILESTONES.map((card, idx) => {
              const cardClasses =
                card.theme === 'cobalt'
                  ? 'bg-[#2563EB] text-white'
                  : card.theme === 'mustard'
                  ? 'bg-[#FACC15] text-[#0A0A0A]'
                  : 'bg-[#F7F8FA] text-[#0A0A0A] border border-neutral-200';
              const metaClasses =
                card.theme === 'cobalt'
                  ? 'text-white/80'
                  : card.theme === 'mustard'
                  ? 'text-[#0A0A0A]/75'
                  : 'text-neutral-500';
              const bodyClasses =
                card.theme === 'cobalt'
                  ? 'text-white/90'
                  : card.theme === 'mustard'
                  ? 'text-[#0A0A0A]/85'
                  : 'text-neutral-700';
              const dividerClasses =
                card.theme === 'cobalt'
                  ? 'border-white/20'
                  : card.theme === 'mustard'
                  ? 'border-[#0A0A0A]/15'
                  : 'border-neutral-200';

              return (
                <div
                  key={card.id}
                  style={
                    idx === 1
                      ? {
                          transform: `translate3d(0, ${centerOffset.toFixed(1)}px, 0)`,
                          willChange: 'transform',
                        }
                      : undefined
                  }
                >
                  <Reveal delayMs={idx * 90} className="h-full">
                    <article
                      className={`flex h-full flex-col justify-between rounded-[22px] p-6 transition-transform duration-300 ease-out hover:-translate-y-1 ${cardClasses}`}
                    >
                    <div>
                      <div className={`flex items-center justify-between gap-2 text-xs font-medium tabular-nums ${metaClasses}`}>
                        <span>{card.kind}</span>
                        <span>{card.period}</span>
                      </div>
                      <h3 className="mt-5 font-display text-2xl font-bold leading-tight tracking-tight">
                        {card.title}
                      </h3>
                      <p className={`mt-1.5 text-sm font-medium ${metaClasses}`}>
                        {card.org}
                      </p>
                      <p className={`mt-5 text-sm leading-relaxed ${bodyClasses}`}>
                        {card.description}
                      </p>
                    </div>

                    <ul className={`mt-8 space-y-2 border-t pt-5 text-xs font-medium ${dividerClasses} ${bodyClasses}`}>
                      {card.highlights.map((highlight) => (
                        <li key={highlight}>{highlight}</li>
                      ))}
                    </ul>
                  </article>
                </Reveal>
                </div>
              );
            })}
          </div>

          {/* Certifications Clean Hairline Grid */}
          <div className="mt-12">
            <Reveal>
              <h3 className="font-display text-xl font-bold tracking-tight text-[#0A0A0A]">
                Certifications
              </h3>
            </Reveal>
            <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {CERTIFICATIONS.map((cert, idx) => (
                <Reveal key={cert.id} delayMs={idx * 45}>
                  <div className="border-t border-neutral-200 py-3.5 transition-colors hover:border-[#2563EB]/40">
                    <p className="text-[11px] font-medium text-neutral-500">
                      {cert.issuer}
                    </p>
                    <p className="mt-0.5 font-display text-sm font-bold text-[#0A0A0A]">
                      {cert.title}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Smooth CSS Grid-Row Accordions mirroring Salient bottom FAQ */}
          <Reveal className="mt-12 border-t border-neutral-200 pt-10">
            <div className="mx-auto max-w-3xl">
              {FAQS.map((item) => {
                const isOpen = openAccordionId === item.id;
                return (
                  <div key={item.id} className="border-b border-neutral-200">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => setOpenAccordionId(isOpen ? null : item.id)}
                      className="group flex w-full items-center justify-between gap-6 py-4 text-left focus-visible:outline-2 focus-visible:outline-[#2563EB]"
                    >
                      <span className="font-display text-base font-bold tracking-tight text-[#0A0A0A] transition-colors group-hover:text-[#2563EB] sm:text-lg">
                        {item.question}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${
                          isOpen
                            ? 'border-[#2563EB] bg-[#2563EB] text-white rotate-45'
                            : 'border-neutral-300 text-neutral-700 group-hover:border-[#0A0A0A]'
                        }`}
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <div className={`accordion-panel ${isOpen ? 'is-open' : ''}`}>
                      <div className="accordion-inner">
                        <p className="pb-4 pr-10 text-sm leading-relaxed text-neutral-600">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Dark Contact & Footer Band mirroring Salient footer */}
      <footer id="contact" className="bg-[#050505] text-white">
        <div className="mx-auto max-w-[1320px] px-6 py-12 lg:px-10 lg:py-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Callout */}
            <Reveal className="lg:col-span-6">
              <h2 className="font-display text-3xl font-bold leading-[1.08] tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl [text-wrap:balance]">
                Let&rsquo;s build something solid
              </h2>
              <p className="mt-3.5 max-w-md text-sm leading-relaxed text-white/75">
                {PROFILE.availability}. Reach out directly for interviews or code walkthroughs.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={PROFILE.mailto}
                  className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#2563EB] px-7 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-[1px] hover:bg-[#1D4ED8] whitespace-nowrap shrink-0"
                >
                  Email Bharath
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-white/25 px-6 text-sm font-medium text-white transition-all duration-200 hover:-translate-y-[1px] hover:border-white hover:bg-white/10 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-sm text-white/70">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 hover:text-white"
                >
                  GitHub
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1 hover:text-white"
                >
                  LinkedIn
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <button
                  type="button"
                  onClick={onOpenResume}
                  className="group inline-flex items-center gap-1 hover:text-white cursor-pointer"
                >
                  Resume
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </div>
            </Reveal>

            {/* Right Minimal Validated Contact Form */}
            <Reveal delayMs={100} className="lg:col-span-6 lg:pl-8">
              <p className="font-display text-xl font-semibold text-white">
                Send a message
              </p>
              <p className="mt-1 text-xs text-white/55">
                Validates your note and prepares a direct email draft to {PROFILE.email}.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {[
                  { label: 'Schedule Interview', msg: 'Hi Bharath, we would like to schedule an interview for our Java backend or full-stack engineering role.' },
                  { label: 'Discuss Role', msg: 'Hi Bharath, I reviewed your portfolio and want to discuss an open software engineering position with our team.' },
                  { label: 'Request Code Walkthrough', msg: 'Hi Bharath, I would love to connect for a quick code walkthrough of your Spring Boot repositories.' },
                ].map((preset) => (
                  <button
                    key={preset.label}
                    type="button"
                    onClick={() => {
                      setFormValues({
                        name: 'Hiring Manager',
                        email: 'recruiter@company.com',
                        message: preset.msg,
                      });
                      setSubmittedHref(null);
                    }}
                    className="inline-flex items-center rounded-lg bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-all hover:bg-[#2563EB] hover:text-white border border-white/10"
                  >
                    + {preset.label}
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-medium text-white/75"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={formValues.name}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, name: e.target.value }));
                      if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                    }}
                    placeholder="Your name"
                    className="mt-1.5 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="panel-fade-in mt-1.5 text-xs text-rose-300">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-medium text-white/75"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={formValues.email}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, email: e.target.value }));
                      if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                    }}
                    placeholder="you@company.com"
                    className="mt-1.5 w-full border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="panel-fade-in mt-1.5 text-xs text-rose-300">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-white/75"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    value={formValues.message}
                    onChange={(e) => {
                      setFormValues((prev) => ({ ...prev, message: e.target.value }));
                      if (errors.message) {
                        setErrors((prev) => ({ ...prev, message: undefined }));
                      }
                    }}
                    placeholder="Tell me about the role or project..."
                    className="mt-1.5 w-full resize-none border-b border-white/25 bg-transparent py-2.5 text-sm text-white placeholder:text-white/35 transition-colors focus:border-[#3B82F6] focus:outline-none"
                  />
                  {errors.message && (
                    <p role="alert" className="panel-fade-in mt-1.5 text-xs text-rose-300">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-[#050505] transition-all duration-200 hover:-translate-y-[1px] hover:bg-blue-100 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#3B82F6]"
                  >
                    Prepare Email Draft
                  </button>
                  {submittedHref && (
                    <a
                      href={submittedHref}
                      className="panel-fade-in inline-flex items-center gap-1.5 text-xs font-semibold text-[#60A5FA] hover:underline"
                    >
                      Draft ready — Open mail app
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </form>
            </Reveal>
          </div>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/55">
            <p>
              © 2026 {PROFILE.name} · {PROFILE.location}
            </p>
            <button
              type="button"
              onClick={handleScrollTop}
              className="group inline-flex items-center gap-1.5 text-white/75 transition-colors hover:text-white whitespace-nowrap"
            >
              Back to top
              <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}
