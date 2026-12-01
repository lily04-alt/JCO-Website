import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import {
  ExplodedValveGraphic,
  RotatingGearsGraphic,
} from '../components/graphics/EngineeringDiagrams';
import { IMAGES } from '../data/images';
import { EQUIPMENT_ITEMS } from '../data/jcoContent';
import type { PageSlug } from '../types/jco';

interface EquipmentPageProps {
  onNavigate: (page: PageSlug) => void;
}

export function EquipmentPage({ onNavigate }: EquipmentPageProps) {
  return (
    <div>
      <PageHero
        image={IMAGES.hydraulicTooling}
        kicker="Equipment & Workshop Capabilities"
        title="Hydraulic tooling, blasting & coating units, NDT gear, and rigging hardware."
        subtitle="Explore our physical equipment readiness—fluid transfer & hydraulic bolt tensioning, abrasive blasting, airless epoxy coating, ultrasonic NDT inspection, and ATEX ventilation."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Equipment' }]}
        onNavigate={onNavigate}
      />

      {/* Visual-First Equipment Grid (Every Card Has Matching Photo or Technical Schematic on Top) */}
      <section className="bg-blueprint-noon py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
              Field &amp; Workshop Fleet
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
              Dedicated tooling for procurement, integrity, and turnarounds.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {EQUIPMENT_ITEMS.map((item) => {
              const photo = item.imageId ? IMAGES[item.imageId] : IMAGES.precisionComponents;
              return (
                <article
                  key={item.id}
                  data-testid={`equipment-card-${item.code}`}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]"
                >
                  {/* Visual on Top */}
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#0A0F1A]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                    />
                  </div>
                  <p className="border-y border-[#9AA5B1]/15 bg-[#0A0F1A]/75 px-5 py-1.5 font-mono text-[11px] text-[#9AA5B1]">
                    {item.caption}
                  </p>

                  {/* Name, Description & Key Specs */}
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#F26B1D] tabular-nums">
                        {item.code} · {item.category}
                      </p>
                      <h3 className="mt-1.5 font-display text-2xl font-bold uppercase leading-snug text-[#E8ECF0]">
                        {item.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#9AA5B1]">
                        {item.description}
                      </p>
                    </div>

                    <ul className="mt-5 space-y-1.5 border-t border-[#9AA5B1]/15 pt-4 text-xs text-[#E8ECF0]">
                      {item.specs.map((spec) => (
                        <li key={spec} className="flex items-start gap-2">
                          <span className="font-mono font-bold text-[#4FC3F7]" aria-hidden="true">
                            ·
                          </span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Mechanical Assembly & Component Catalogue Bridge */}
      <section className="border-t border-[#9AA5B1]/20 bg-[#141B26] py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                Mechanical Component Readiness
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
                Precision assembly verification before dispatch.
              </h2>
              <p className="mt-4 text-base leading-[1.7] text-[#9AA5B1]">
                Every valve, ANSI flange, camlock coupling, and hydraulic hose assembly staged
                through JCO undergoes dimensional alignment and sealing-face checks prior to
                export crating.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('products')}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#9AA5B1]/30 bg-[#1F3A5F] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#284B7A]"
                >
                  Open Component Catalogue
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('rfq')}
                  className="btn-flare-primary inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2.5 text-xs uppercase tracking-wider"
                >
                  Request a Quote
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ExplodedValveGraphic />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-[#9AA5B1]/20 bg-[#0A0F1A] py-14 text-[#E8ECF0]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:px-8">
          <div className="max-w-xl">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#4FC3F7]">
              Workshop &amp; Turnaround Kitting
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#E8ECF0]">
              Need hydraulic tensioning, blasting, or spare kitting for an outage?
            </h2>
          </div>
          <div className="h-28 w-40 shrink-0 rounded-md border border-[#9AA5B1]/25 bg-[#141B26] p-2">
            <RotatingGearsGraphic />
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rfq')}
            className="btn-flare-primary inline-flex min-h-[46px] items-center gap-2 rounded-md px-6 py-3 text-xs uppercase tracking-wider shrink-0"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
