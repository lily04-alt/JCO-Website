import { useState } from 'react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IndustriesSceneGraphic } from '../components/graphics/IndustriesSceneGraphic';
import { IMAGES } from '../data/images';
import { EQUIPMENT_ITEMS, INDUSTRIES_LIST } from '../data/jcoContent';
import type { PageSlug } from '../types/jco';
import { getEquipmentForIndustry } from '../utils/rfqLogic';

interface IndustriesPageProps {
  onNavigate: (page: PageSlug) => void;
}

export function IndustriesPage({ onNavigate }: IndustriesPageProps) {
  const [expandedIndustryId, setExpandedIndustryId] = useState<string | null>(
    INDUSTRIES_LIST[0]?.id ?? null
  );

  return (
    <div>
      <PageHero
        customBackdrop={<IndustriesSceneGraphic />}
        kicker="Target Markets & Industrial Sectors"
        title="Supporting oil and gas operators, contractors, refineries, power plants, and EPC teams."
        subtitle="JCO delivers technical hardware supply, tank maintenance, NDT inspection, protective coating, and logistics across five principal target markets in Nigeria."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Target Markets & Industries' }]}
        onNavigate={onNavigate}
      />

      <section className="bg-blueprint-noon py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
              Five Core Target Markets
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
              Sector-aligned procurement and engineering support.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {INDUSTRIES_LIST.map((industry) => {
              const photo = industry.imageId ? IMAGES[industry.imageId] : IMAGES.offshoreMarine;
              const isExpanded = expandedIndustryId === industry.id;
              const sectorEquipment = getEquipmentForIndustry(EQUIPMENT_ITEMS, industry.id);

              return (
                <article
                  key={industry.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0A0F1A]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/90 via-[#0A0F1A]/25 to-transparent" />
                    <div className="absolute right-4 bottom-3 left-4 flex items-end justify-between gap-2 text-[#E8ECF0]">
                      <span className="font-mono text-xs font-semibold text-[#F5B700] tabular-nums">
                        {industry.index} · {industry.shortTag}
                      </span>
                    </div>
                  </div>
                  <p className="border-b border-[#9AA5B1]/15 bg-[#0A0F1A]/75 px-5 py-1.5 font-mono text-[11px] text-[#9AA5B1]">
                    {photo.caption}
                  </p>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                        {industry.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#9AA5B1]">
                        {industry.description}
                      </p>
                    </div>

                    <div className="mt-5 border-t border-[#9AA5B1]/15 pt-4">
                      <button
                        type="button"
                        onClick={() =>
                          setExpandedIndustryId(isExpanded ? null : industry.id)
                        }
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between text-left font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4FC3F7] hover:text-[#F5B700]"
                      >
                        <span>Sector Scope &amp; Supplied Hardware</span>
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            isExpanded ? 'rotate-180 text-[#F26B1D]' : ''
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <p className="mt-2 text-xs font-medium text-[#E8ECF0]">
                        {industry.focusAreas.join(' · ')}
                      </p>

                      {isExpanded && (
                        <div className="mt-3 space-y-2 border-t border-[#9AA5B1]/15 pt-3">
                          {sectorEquipment.map((eq) => (
                            <div
                              key={eq.id}
                              className="flex items-center gap-2.5 rounded border border-[#9AA5B1]/15 bg-[#0A0F1A] p-2"
                            >
                              <img
                                src={
                                  (eq.imageId ? IMAGES[eq.imageId] : IMAGES.precisionComponents).src
                                }
                                alt={eq.name}
                                referrerPolicy="no-referrer"
                                className="h-10 w-14 shrink-0 rounded object-cover"
                              />
                              <div className="min-w-0">
                                <p className="font-mono text-[10px] font-semibold text-[#F26B1D]">
                                  {eq.code}
                                </p>
                                <p className="truncate text-xs font-semibold text-[#E8ECF0]">
                                  {eq.name}
                                </p>
                              </div>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-t border-[#9AA5B1]/20 bg-[#141B26] py-14 text-[#E8ECF0]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
              Turnaround &amp; Sector Mobilization
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0]">
              Staging materials for your facility or marine corridor?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#9AA5B1]">
              Share your target delivery state and bill of materials through our quotation portal.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('rfq')}
            className="btn-flare-primary inline-flex min-h-[44px] items-center gap-2 rounded-md px-6 py-3 text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </section>
    </div>
  );
}
