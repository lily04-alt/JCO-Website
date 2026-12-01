import type { ReactNode } from 'react';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import type { ImageAssetEntry, MediaAsset, PageSlug } from '../types/jco';

export interface BreadcrumbItem {
  label: string;
  page?: PageSlug;
  serviceId?: string | null;
}

interface PageHeroProps {
  image?: ImageAssetEntry;
  asset?: MediaAsset;
  kicker: string;
  title: string;
  subtitle: string;
  breadcrumbs?: BreadcrumbItem[];
  onNavigate?: (page: PageSlug, serviceId?: string | null) => void;
  compact?: boolean;
  customBackdrop?: ReactNode;
  actions?: ReactNode;
}

export function PageHero({
  image,
  asset,
  kicker,
  title,
  subtitle,
  breadcrumbs,
  onNavigate,
  compact = false,
  customBackdrop,
  actions,
}: PageHeroProps) {
  const photoSrc = image?.src ?? asset?.poster;
  const photoAlt = image?.alt ?? asset?.alt ?? title;
  const objectPosition = image?.objectPosition ?? asset?.objectPosition ?? 'center center';

  return (
    <section
      className={`relative overflow-hidden border-b border-[#9AA5B1]/20 bg-[#0A0F1A] text-[#E8ECF0] ${
        compact ? 'py-12 sm:py-16' : 'py-16 sm:py-20 lg:py-24'
      }`}
    >
      {/* Background layer: Custom animated graphic, Refinery-at-Night photography with dark scrim, or blueprint grid */}
      {customBackdrop ? (
        customBackdrop
      ) : photoSrc ? (
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <img
            src={photoSrc}
            alt={photoAlt}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover opacity-28 brightness-75 contrast-110"
            style={{ objectPosition }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,15,26,0.96) 0%, rgba(10,15,26,0.86) 58%, rgba(20,27,38,0.72) 100%)',
            }}
          />
        </div>
      ) : (
        <div className="bg-blueprint-noon pointer-events-none absolute inset-0" aria-hidden="true" />
      )}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Universal Inner-Page Back to Home + Breadcrumbs Bar */}
        {onNavigate && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#9AA5B1]/15 pb-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#9AA5B1]/30 bg-[#141B26]/90 px-3 py-1.5 text-xs font-semibold text-[#E8ECF0] backdrop-blur-sm transition-colors hover:border-[#F26B1D] hover:bg-[#1F3A5F] whitespace-nowrap"
            >
              <ArrowLeft className="h-3.5 w-3.5 text-[#F26B1D]" aria-hidden="true" />
              Back to Home
            </button>

            {breadcrumbs && breadcrumbs.length > 0 && (
              <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-xs text-[#9AA5B1]">
                {breadcrumbs.map((crumb, idx) => {
                  const isLast = idx === breadcrumbs.length - 1;
                  return (
                    <span key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                      {idx > 0 && (
                        <ChevronRight className="h-3.5 w-3.5 text-[#9AA5B1]/70" aria-hidden="true" />
                      )}
                      {crumb.page && !isLast ? (
                        <a
                          href={
                            crumb.page === 'home'
                              ? '/'
                              : crumb.serviceId
                                ? `/services/${crumb.serviceId}`
                                : `/${crumb.page}`
                          }
                          onClick={(e) => {
                            e.preventDefault();
                            onNavigate(crumb.page!, crumb.serviceId ?? null);
                          }}
                          className="font-medium text-[#4FC3F7] hover:text-[#E8ECF0] hover:underline"
                        >
                          {crumb.label}
                        </a>
                      ) : (
                        <span className="font-semibold text-[#E8ECF0]" aria-current={isLast ? 'page' : undefined}>
                          {crumb.label}
                        </span>
                      )}
                    </span>
                  );
                })}
              </nav>
            )}
          </div>
        )}

        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
            {kicker}
          </p>
          <h1 className="mt-2.5 font-display text-[2.25rem] font-extrabold uppercase leading-[1.05] tracking-[-0.02em] text-[#E8ECF0] sm:text-5xl lg:text-[3.5rem]">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-[1.7] text-[#9AA5B1] sm:text-lg">
            {subtitle}
          </p>
          {actions && <div className="mt-7 flex flex-wrap items-center gap-4">{actions}</div>}
        </div>
      </div>
    </section>
  );
}
