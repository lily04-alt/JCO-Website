import { useState } from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown, Clock } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ExplodedValveGraphic,
  RotatingGearsGraphic,
  TankCrossSectionGraphic,
} from '../components/graphics/EngineeringDiagrams';
import { IMAGES } from '../data/images';
import { EQUIPMENT_ITEMS } from '../data/jcoContent';
import { MANDATES_REGISTRY } from '../data/mandates';
import type { PageSlug, ServiceItem } from '../types/jco';
import { getEquipmentForService, getRelatedMandatesForService } from '../utils/rfqLogic';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onBackToServices: () => void;
  onRequestServiceQuote: (service: ServiceItem) => void;
  onNavigate: (page: PageSlug, serviceId?: string | null) => void;
}

export function ServiceDetailPage({
  service,
  onBackToServices,
  onRequestServiceQuote,
  onNavigate,
}: ServiceDetailPageProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const photo = IMAGES[service.imageId];
  const relatedMandates = getRelatedMandatesForService(MANDATES_REGISTRY, service.id, 4);
  const matchedEquipment = getEquipmentForService(EQUIPMENT_ITEMS, service.id);

  return (
    <div>
      <PageHero
        image={photo}
        kicker={`Service ${service.index} · Technical Capability`}
        title={service.title}
        subtitle={service.summary}
        breadcrumbs={[
          { label: 'Home', page: 'home' },
          { label: 'Services', page: 'services' },
          { label: service.title },
        ]}
        onNavigate={onNavigate}
        actions={
          <>
            <button
              type="button"
              onClick={() => onRequestServiceQuote(service)}
              className="btn-flare-primary inline-flex min-h-[44px] items-center gap-2 rounded-md px-6 py-3 text-xs uppercase tracking-wider"
            >
              Request a Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onBackToServices}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#9AA5B1]/30 bg-[#141B26] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#4FC3F7] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              All Services
            </button>
          </>
        }
      />

      {/* Representative Visual Showcase + Overview & Technical Graphic */}
      <section className="bg-[#141B26] py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                01 · Operational Overview
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
                Scope &amp; Technical Execution
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#9AA5B1]">{service.overview}</p>

              <h3 className="mt-7 font-display text-xl font-bold uppercase text-[#E8ECF0]">
                Core Scope of Work
              </h3>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#E8ECF0]/90">
                {service.capabilities.map((cap) => (
                  <li key={cap} className="flex items-start gap-2.5">
                    <span className="mt-0.5 font-mono text-xs font-bold text-[#F26B1D]" aria-hidden="true">
                      →
                    </span>
                    <span>{cap}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8">
                {service.graphicVariant === 'tank' ? (
                  <TankCrossSectionGraphic />
                ) : service.graphicVariant === 'mechanical' || service.graphicVariant === 'piping' ? (
                  <ExplodedValveGraphic />
                ) : (
                  <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4FC3F7]">
                      Service Deliverables · {service.index}
                    </p>
                    <div className="mx-auto my-3 h-40 max-w-xs">
                      <RotatingGearsGraphic />
                    </div>
                    <p className="font-mono text-xs text-[#9AA5B1]">{service.deliverables}</p>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-6">
              <figure className="overflow-hidden rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A]">
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                    style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                  />
                </div>
                <figcaption className="border-t border-[#9AA5B1]/20 bg-[#0A0F1A] px-5 py-3 font-mono text-xs text-[#9AA5B1]">
                  {photo.caption}
                </figcaption>
              </figure>

              {/* Tooling & Standards Summary */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4FC3F7]">
                    Field Tooling &amp; Equipment
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#E8ECF0]">
                    {service.equipmentList.map((eq) => (
                      <li key={eq}>· {eq}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F26B1D]">
                    Reference Standards
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs text-[#E8ECF0]">
                    {service.standards.map((std) => (
                      <li key={std}>· {std}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Step-by-Step Delivery Workflow */}
      <section className="border-y border-[#9AA5B1]/20 bg-[#0A0F1A] py-14 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
            02 · Execution Sequence
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0]">
            Step-by-Step Delivery Workflow
          </h2>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {service.processSteps.map((step) => (
              <div key={step.step} className="rounded-lg border border-[#9AA5B1]/20 bg-[#141B26] p-6">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F26B1D] tabular-nums">
                  Step {step.step}
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA5B1]">{step.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Photographed Key Equipment & Tooling Used */}
      <section className="border-b border-[#9AA5B1]/20 bg-[#141B26] py-14 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                Photographed Hardware &amp; Instrumentation
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold uppercase text-[#E8ECF0]">
                Key Equipment &amp; Tooling Used
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('equipment')}
              className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4FC3F7] hover:text-[#F5B700]"
            >
              View Full Equipment Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {matchedEquipment.map((eq) => {
              const eqPhoto = eq.imageId ? IMAGES[eq.imageId] : IMAGES.precisionComponents;
              return (
                <article
                  key={eq.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A]"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#141B26]">
                    <img
                      src={eqPhoto.src}
                      alt={eqPhoto.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-mono text-[11px] font-semibold text-[#F26B1D]">
                        {eq.code} · {eq.category}
                      </p>
                      <h3 className="mt-1 font-display text-lg font-bold uppercase leading-tight text-[#E8ECF0]">
                        {eq.name}
                      </h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#9AA5B1]">
                        {eq.description}
                      </p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Related Mandates Strip pulled from /src/data/mandates.ts */}
      {relatedMandates.length > 0 && (
        <section className="bg-[#0A0F1A] py-14 text-[#E8ECF0]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                  03 · Related Mandates
                </p>
                <h2 className="mt-1.5 font-display text-3xl font-bold uppercase text-[#E8ECF0]">
                  Relevant Executed &amp; Active Scopes
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('mandates-qhse')}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4FC3F7] hover:text-[#F5B700]"
              >
                View Full Mandates &amp; QHSE Register
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 md:grid-cols-2">
              {relatedMandates.map((m) => {
                const isOngoing = m.status === 'Ongoing';
                return (
                  <div
                    key={m.id}
                    className="rounded-lg border border-[#9AA5B1]/20 bg-[#141B26] p-5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-semibold text-[#4FC3F7] tabular-nums">
                        {m.year} · {m.client}
                      </span>
                      <span
                        className={`inline-flex items-center gap-1 font-mono text-[11px] font-semibold uppercase ${
                          isOngoing ? 'text-[#F5B700]' : 'text-emerald-400'
                        }`}
                      >
                        {isOngoing ? (
                          <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        {m.status}
                      </span>
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#E8ECF0]">
                      {m.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* FAQ Accordion & Direct Quote Band */}
      <section className="border-t border-[#9AA5B1]/20 bg-[#141B26] py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
            04 · Technical Clarifications
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0]">
            Frequently Asked Questions
          </h2>

          <div className="mt-6 divide-y divide-[#9AA5B1]/20 border-t border-b border-[#9AA5B1]/20">
            {service.faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={faq.question} className="py-4">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 py-1.5 text-left font-display text-xl font-semibold text-[#E8ECF0] hover:text-[#4FC3F7]"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-[#F26B1D]' : 'text-[#9AA5B1]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-2 pb-1 text-sm leading-relaxed text-[#9AA5B1]">{faq.answer}</p>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-6 rounded-lg border border-[#9AA5B1]/25 bg-[#0A0F1A] p-7 text-[#E8ECF0]">
            <div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                Need {service.title} Support?
              </h3>
              <p className="mt-1 text-sm text-[#9AA5B1]">
                Queue this service directly into our quotation portal or inspect field tooling.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => onNavigate('equipment')}
                className="inline-flex min-h-[42px] items-center rounded-md border border-[#9AA5B1]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#1F3A5F]"
              >
                View Equipment
              </button>
              <button
                type="button"
                onClick={() => onRequestServiceQuote(service)}
                className="btn-flare-primary inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2 text-xs uppercase tracking-wider"
              >
                Request a Quote
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
