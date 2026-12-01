import { ArrowRight } from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { IMAGES } from '../data/images';
import { SERVICES_LIST } from '../data/jcoContent';
import type { PageSlug, ServiceItem } from '../types/jco';

interface ServicesPageProps {
  onRequestServiceQuote: (service: ServiceItem) => void;
  onSelectServiceDetail: (serviceId: string) => void;
  onNavigate: (page: PageSlug) => void;
}

export function ServicesPage({
  onRequestServiceQuote,
  onSelectServiceDetail,
  onNavigate,
}: ServicesPageProps) {
  return (
    <div>
      <PageHero
        image={IMAGES.blackEngineersPpe}
        kicker="Industrial & Technical Services"
        title="Integrated procurement, maintenance, and asset support."
        subtitle="Seven dedicated service disciplines engineered to keep fluid transfer systems, storage tanks, piping networks, and industrial equipment operating reliably across Nigeria."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Services' }]}
        onNavigate={onNavigate}
      />

      <section className="bg-blueprint-noon py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
              01–07 · Core Service Categories
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
              Specialized execution from sourcing to field support.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2">
            {SERVICES_LIST.map((service) => {
              const photo = IMAGES[service.imageId];
              return (
                <article
                  key={service.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] transition-colors hover:border-[#F26B1D]/60"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0A0F1A]">
                    <img
                      src={photo.src}
                      alt={photo.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/90 via-[#0A0F1A]/30 to-transparent" />
                    <div className="relative z-10 flex h-full items-end p-6">
                      <div>
                        <span className="font-mono text-xs font-semibold uppercase tracking-[0.12em] text-[#F5B700] tabular-nums">
                          Service {service.index}
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                          {service.title}
                        </h3>
                      </div>
                    </div>
                  </div>
                  <p className="border-b border-[#9AA5B1]/15 bg-[#0A0F1A]/75 px-6 py-2 font-mono text-[11px] text-[#9AA5B1]">
                    {photo.caption}
                  </p>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="text-sm leading-relaxed text-[#9AA5B1]">{service.summary}</p>
                      <ul className="mt-5 space-y-2 border-t border-[#9AA5B1]/15 pt-4 text-sm text-[#E8ECF0]">
                        {service.capabilities.map((cap) => (
                          <li key={cap} className="flex items-start gap-2.5">
                            <span
                              className="mt-0.5 font-mono text-xs font-bold text-[#F26B1D]"
                              aria-hidden="true"
                            >
                              →
                            </span>
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#9AA5B1]/15 pt-4">
                      <button
                        type="button"
                        onClick={() => onSelectServiceDetail(service.id)}
                        className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#4FC3F7] hover:text-[#F5B700] whitespace-nowrap"
                      >
                        View Service Details
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>

                      <button
                        type="button"
                        onClick={() => onRequestServiceQuote(service)}
                        className="btn-flare-primary inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-xs uppercase tracking-wider whitespace-nowrap shrink-0"
                      >
                        Request a Quote
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
