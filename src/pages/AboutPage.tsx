import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { ProcessPipeTimeline } from '../components/graphics/ProcessPipeTimeline';
import { IMAGES } from '../data/images';
import { ABOUT_POSITIONING, COMPANY_INFO } from '../data/jcoContent';
import type { PageSlug } from '../types/jco';

interface AboutPageProps {
  onNavigate: (page: PageSlug) => void;
}

export function AboutPage({ onNavigate }: AboutPageProps) {
  return (
    <div>
      <PageHero
        image={IMAGES.procurementWarehouse}
        kicker="About JCO Oil and Gas Services Limited"
        title="Built for dependable industrial supply and technical execution in Nigeria."
        subtitle="Incorporated on 28 March 2019 (RC 1572769), we partner with energy operators, EPC contractors, and plant teams for verified procurement, asset maintenance, NDT, and logistics reliability."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'About' }]}
        onNavigate={onNavigate}
      />

      {/* Corporate Identity & Registration Record */}
      <section className="bg-[#141B26] py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                Corporate Identity
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
                Focused on practical procurement and engineering support.
              </h2>
              <div className="mt-5 space-y-4 text-base leading-relaxed text-[#9AA5B1]">
                {ABOUT_POSITIONING.leadStatements.map((statement) => (
                  <p key={statement}>{statement}</p>
                ))}
              </div>

              <dl className="mt-8 grid grid-cols-1 gap-4 rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5 sm:grid-cols-2">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9AA5B1]">
                    Registration &amp; Type
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#E8ECF0]">
                    RC {COMPANY_INFO.rcNumber} · {COMPANY_INFO.companyType}
                  </dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9AA5B1]">
                    Incorporation &amp; Status
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#E8ECF0]">
                    {COMPANY_INFO.incorporatedDate} · {COMPANY_INFO.status}
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="font-mono text-[11px] uppercase tracking-wider text-[#9AA5B1]">
                    Registered Office Address
                  </dt>
                  <dd className="mt-1 text-sm font-semibold text-[#E8ECF0]">
                    {COMPANY_INFO.address}
                  </dd>
                </div>
              </dl>
            </div>

            <figure className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] lg:col-span-5">
              <div className="relative flex-1 min-h-[280px] overflow-hidden">
                <img
                  src={IMAGES.epcEngineersSite.src}
                  alt={IMAGES.epcEngineersSite.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: IMAGES.epcEngineersSite.objectPosition }}
                />
              </div>
              <figcaption className="border-t border-[#9AA5B1]/20 bg-[#0A0F1A] px-5 py-3 font-mono text-xs text-[#9AA5B1]">
                {IMAGES.epcEngineersSite.caption}
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* Operating Principles & Five-Phase Delivery Lifecycle */}
      <section className="bg-blueprint-noon border-t border-[#9AA5B1]/20 py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
              How We Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
              Four commitments &amp; five delivery phases.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {[
              {
                index: '01',
                title: 'Specification Fidelity',
                text: 'We cross-check part codes, pressure ratings, flange facings, and material grades before issuing quotations or dispatching stock.',
              },
              {
                index: '02',
                title: 'Transparent Lead-Time Planning',
                text: 'Procurement schedules reflect realistic manufacturer and freight timelines across Nigerian ports and inland routes.',
              },
              {
                index: '03',
                title: 'Disciplined Field Coordination',
                text: 'Maintenance, fabrication fit-up, tank recalibration, and coating crews deploy under strict permit-to-work controls.',
              },
              {
                index: '04',
                title: 'Accountable Documentation',
                text: 'Every delivery package includes clear packing lists, inspection notes, and traceable commercial references.',
              },
            ].map((item) => (
              <div
                key={item.index}
                className="rounded-lg border border-[#9AA5B1]/20 bg-[#141B26] p-6"
              >
                <span className="font-mono text-xs font-semibold text-[#F26B1D] tabular-nums">
                  {item.index}.
                </span>
                <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#9AA5B1]">{item.text}</p>
              </div>
            ))}
          </div>

          <div className="mt-14 border-t border-[#9AA5B1]/20 pt-12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
              Execution Lifecycle
            </p>
            <h3 className="mt-1.5 font-display text-3xl font-bold uppercase text-[#E8ECF0]">
              Assess → Plan → Execute → Inspect → Handover
            </h3>
            <ProcessPipeTimeline />
          </div>

          <div className="mt-12 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#9AA5B1]/30 bg-[#1F3A5F] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#284B7A] transition-colors"
            >
              Explore Service Capabilities
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('rfq')}
              className="btn-flare-primary inline-flex min-h-[44px] items-center gap-2 rounded-md px-6 py-3 text-xs uppercase tracking-wider"
            >
              Request a Quote
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
