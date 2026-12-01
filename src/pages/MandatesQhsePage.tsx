import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { PageHero } from '../components/PageHero';
import { PressureGaugeDial } from '../components/graphics/EngineeringDiagrams';
import { IMAGES } from '../data/images';
import { COMPANY_INFO, QHSE_PILLARS } from '../data/jcoContent';
import { MANDATES_REGISTRY } from '../data/mandates';
import type { MandateCategory, MandateStatus, PageSlug } from '../types/jco';
import { computeMandateMetrics, filterMandates } from '../utils/rfqLogic';

interface MandatesQhsePageProps {
  onNavigate: (page: PageSlug) => void;
}

const CATEGORIES: Array<'All' | MandateCategory> = [
  'All',
  'Tank Recalibration & Cleaning',
  'Purging, Testing & NDT',
  'Fabrication & Mechanical',
  'Safety & Instrumentation',
  'Procurement & Coating',
];

export function MandatesQhsePage({ onNavigate }: MandatesQhsePageProps) {
  const [yearFilter, setYearFilter] = useState<'All' | 2025 | 2026>('All');
  const [statusFilter, setStatusFilter] = useState<'All' | MandateStatus>('All');
  const [clientFilter, setClientFilter] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<'All' | MandateCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const metrics = useMemo(() => computeMandateMetrics(MANDATES_REGISTRY), []);

  const uniqueClients = useMemo(() => {
    const names = Array.from(new Set(MANDATES_REGISTRY.map((m) => m.client))).sort();
    return ['All', ...names];
  }, []);

  const filteredMandates = useMemo(
    () =>
      filterMandates(MANDATES_REGISTRY, {
        year: yearFilter,
        status: statusFilter,
        client: clientFilter,
        category: categoryFilter,
        searchQuery,
      }),
    [yearFilter, statusFilter, clientFilter, categoryFilter, searchQuery]
  );

  const resetFilters = () => {
    setYearFilter('All');
    setStatusFilter('All');
    setClientFilter('All');
    setCategoryFilter('All');
    setSearchQuery('');
  };

  return (
    <div>
      {/* a) Intro: Track Record + QHSE Commitment */}
      <PageHero
        image={IMAGES.blackEngineersPpe}
        kicker="Project Track Record & QHSE"
        title="Mandates delivered with disciplined field safety and quality control."
        subtitle="Review JCO Oil and Gas Services Limited’s verified 2025–2026 ongoing and completed mandates alongside our permit-to-work, PPE, ATEX, QA/QC, and environmental safeguards."
        breadcrumbs={[{ label: 'Home', page: 'home' }, { label: 'Mandates & QHSE' }]}
        onNavigate={onNavigate}
        actions={
          <button
            type="button"
            onClick={() => onNavigate('rfq')}
            className="btn-flare-primary inline-flex min-h-[44px] items-center gap-2 rounded-md px-5 py-2.5 text-xs uppercase tracking-wider"
          >
            Request a Quote
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        }
      />

      {/* b) Dynamically Computed Key Figures */}
      <section aria-label="Mandate Key Figures" className="border-b border-[#9AA5B1]/20 bg-[#141B26] py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5">
              <p
                data-testid="metric-total-mandates"
                className="font-mono text-3xl font-bold text-[#E8ECF0] tabular-nums"
              >
                {metrics.total}
              </p>
              <p className="mt-1 text-xs font-medium text-[#9AA5B1]">
                Total Recorded Mandates
              </p>
            </div>
            <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5">
              <p
                data-testid="metric-completed-mandates"
                className="font-mono text-3xl font-bold text-emerald-400 tabular-nums"
              >
                {metrics.completed}
              </p>
              <p className="mt-1 text-xs font-medium text-[#9AA5B1]">
                Completed Mandates (2025–2026)
              </p>
            </div>
            <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5">
              <p
                data-testid="metric-ongoing-mandates"
                className="font-mono text-3xl font-bold text-[#F5B700] tabular-nums"
              >
                {metrics.ongoing}
              </p>
              <p className="mt-1 text-xs font-medium text-[#9AA5B1]">
                Ongoing Active Mandates (2026)
              </p>
            </div>
            <div className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-5">
              <p
                data-testid="metric-unique-clients"
                className="font-mono text-3xl font-bold text-[#4FC3F7] tabular-nums"
              >
                {metrics.uniqueClients}
              </p>
              <p className="mt-1 text-xs font-medium text-[#9AA5B1]">
                Client Organizations Served
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* c) Filterable Mandates Registry (Year, Status, Client, Category, Search) */}
      <section className="bg-blueprint-noon py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                01 · Project Mandates Register
              </p>
              <h2 className="mt-1.5 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
                Ongoing &amp; Delivered Industrial Scopes
              </h2>
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#9AA5B1] tabular-nums">
              Showing {filteredMandates.length} of {metrics.total} Mandates
            </p>
          </div>

          {/* Filter Toolbar */}
          <div className="mt-7 rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-5">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
              {/* Year Buttons */}
              <div className="md:col-span-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9AA5B1]">
                  Year
                </span>
                <div className="mt-1.5 flex gap-1.5" role="group" aria-label="Filter by year">
                  {(['All', 2026, 2025] as const).map((yr) => {
                    const active = yearFilter === yr;
                    return (
                      <button
                        key={String(yr)}
                        type="button"
                        onClick={() => setYearFilter(yr)}
                        aria-pressed={active}
                        className={`min-h-[38px] flex-1 rounded-md px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#F26B1D] text-[#0A0F1A]'
                            : 'border border-[#9AA5B1]/25 bg-[#0A0F1A] text-[#9AA5B1] hover:border-[#9AA5B1]/50 hover:text-[#E8ECF0]'
                        }`}
                      >
                        {yr === 'All' ? 'All' : yr}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Status Buttons */}
              <div className="md:col-span-3">
                <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9AA5B1]">
                  Status
                </span>
                <div className="mt-1.5 flex gap-1.5" role="group" aria-label="Filter by status">
                  {(['All', 'Ongoing', 'Completed'] as const).map((st) => {
                    const active = statusFilter === st;
                    return (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setStatusFilter(st)}
                        aria-pressed={active}
                        className={`min-h-[38px] flex-1 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#F26B1D] text-[#0A0F1A]'
                            : 'border border-[#9AA5B1]/25 bg-[#0A0F1A] text-[#9AA5B1] hover:border-[#9AA5B1]/50 hover:text-[#E8ECF0]'
                        }`}
                      >
                        {st}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Client Filter */}
              <div className="md:col-span-2">
                <label
                  htmlFor="mandate-client-filter"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9AA5B1]"
                >
                  Client
                </label>
                <select
                  id="mandate-client-filter"
                  value={clientFilter}
                  onChange={(e) => setClientFilter(e.target.value)}
                  className="mt-1.5 h-[38px] w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 text-xs font-medium text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                >
                  {uniqueClients.map((cl) => (
                    <option key={cl} value={cl}>
                      {cl === 'All' ? 'All Clients' : cl}
                    </option>
                  ))}
                </select>
              </div>

              {/* Category Filter */}
              <div className="md:col-span-2">
                <label
                  htmlFor="mandate-category-filter"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9AA5B1]"
                >
                  Category
                </label>
                <select
                  id="mandate-category-filter"
                  value={categoryFilter}
                  onChange={(e) =>
                    setCategoryFilter(e.target.value as 'All' | MandateCategory)
                  }
                  className="mt-1.5 h-[38px] w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] px-2.5 text-xs font-medium text-[#E8ECF0] focus:border-[#4FC3F7] focus:outline-none"
                >
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat === 'All' ? 'All Categories' : cat}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search */}
              <div className="md:col-span-2">
                <label
                  htmlFor="mandate-search"
                  className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#9AA5B1]"
                >
                  Search Scope
                </label>
                <div className="relative mt-1.5">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[#9AA5B1]"
                    aria-hidden="true"
                  />
                  <input
                    id="mandate-search"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Tank, purging, NDT..."
                    className="h-[38px] w-full rounded-md border border-[#9AA5B1]/30 bg-[#0A0F1A] pr-2.5 pl-8 text-xs text-[#E8ECF0] placeholder:text-[#9AA5B1]/60 focus:border-[#4FC3F7] focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Empty State or Desktop Table + Mobile Cards */}
          {filteredMandates.length === 0 ? (
            <div className="mt-6 rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-10 text-center">
              <p className="font-display text-xl font-bold uppercase text-[#E8ECF0]">
                No mandates match the selected filters
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#9AA5B1]/30 bg-[#1F3A5F] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#284B7A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset Filters
              </button>
            </div>
          ) : (
            <>
              {/* Desktop Data Table */}
              <div className="mt-6 hidden overflow-x-auto rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] md:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#9AA5B1]/20 bg-[#1F3A5F]/45 font-mono text-[11px] uppercase tracking-wider text-[#4FC3F7]">
                      <th scope="col" className="px-4 py-3 font-semibold">Year</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Client</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Scope Description</th>
                      <th scope="col" className="px-4 py-3 font-semibold">Discipline</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#9AA5B1]/15">
                    {filteredMandates.map((item) => {
                      const isOngoing = item.status === 'Ongoing';
                      return (
                        <tr key={item.id} className="hover:bg-[#1F3A5F]/25">
                          <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#E8ECF0] tabular-nums whitespace-nowrap">
                            {item.year}
                          </td>
                          <td className="px-4 py-3.5 whitespace-nowrap">
                            <span
                              className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold ${
                                isOngoing ? 'text-[#F5B700]' : 'text-emerald-400'
                              }`}
                            >
                              {isOngoing ? (
                                <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              ) : (
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                              )}
                              {item.status}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-semibold text-[#E8ECF0] whitespace-nowrap">
                            {item.client}
                          </td>
                          <td className="px-4 py-3.5 text-[#E8ECF0]">{item.description}</td>
                          <td className="px-4 py-3.5 font-mono text-xs text-[#9AA5B1] whitespace-nowrap">
                            {item.category}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Mobile Card List */}
              <div className="mt-6 space-y-3 md:hidden">
                {filteredMandates.map((item) => {
                  const isOngoing = item.status === 'Ongoing';
                  return (
                    <article
                      key={item.id}
                      className="rounded-lg border border-[#9AA5B1]/25 bg-[#141B26] p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold text-[#4FC3F7] tabular-nums">
                          {item.year} · {item.client}
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 font-mono text-xs font-semibold ${
                            isOngoing ? 'text-[#F5B700]' : 'text-emerald-400'
                          }`}
                        >
                          {isOngoing ? (
                            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                          ) : (
                            <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          )}
                          {item.status}
                        </span>
                      </div>
                      <p className="mt-2 text-sm font-medium text-[#E8ECF0]">{item.description}</p>
                      <p className="mt-2 font-mono text-[11px] text-[#9AA5B1]">{item.category}</p>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </section>

      {/* d) QHSE Policy, PPE, PTW, ATEX, QA/QC, Environmental Care & Safety Placeholders */}
      <section className="border-t border-[#9AA5B1]/20 bg-[#141B26] py-16 text-[#E8ECF0]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                02 · Quality, Health, Safety &amp; Environment (QHSE)
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl">
                Operational Safety, ATEX Discipline &amp; Material QA/QC
              </h2>
            </div>
            <p className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#F5B700]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              {COMPANY_INFO.certificationsPlaceholder}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {QHSE_PILLARS.map((pillar) => (
              <div
                key={pillar.index}
                className="rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-7"
              >
                <span className="font-mono text-xs font-semibold text-[#F26B1D] tabular-nums">
                  {pillar.index}.
                </span>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#E8ECF0]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#9AA5B1]">{pillar.detail}</p>
              </div>
            ))}
          </div>

          {/* Field PPE Visual + Safety Stat Placeholders */}
          <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
            <figure className="overflow-hidden rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] lg:col-span-5">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.fabWeldersPpe.src}
                  alt={IMAGES.fabWeldersPpe.alt}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="h-full w-full object-cover"
                  style={{ objectPosition: IMAGES.fabWeldersPpe.objectPosition }}
                />
              </div>
              <figcaption className="border-t border-[#9AA5B1]/20 bg-[#0A0F1A] px-4 py-2.5 font-mono text-[11px] text-[#9AA5B1]">
                {IMAGES.fabWeldersPpe.caption}
              </figcaption>
            </figure>

            <div className="flex flex-col justify-between rounded-lg border border-[#9AA5B1]/25 bg-[#0A0F1A] p-7 text-[#E8ECF0] lg:col-span-7">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#4FC3F7]">
                  Safety Target Benchmarks (Placeholders Until Audited Metrics Supplied)
                </p>
                <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <PressureGaugeDial
                    readingLabel="[0.00 LTI]"
                    label="Placeholder until supplied"
                    targetPercent={98}
                    accent="amber"
                  />
                  <PressureGaugeDial
                    readingLabel="[100% PPE]"
                    label="Placeholder until supplied"
                    targetPercent={100}
                    accent="cyan"
                  />
                  <PressureGaugeDial
                    readingLabel="[100% QA]"
                    label="Placeholder until supplied"
                    targetPercent={100}
                    accent="orange"
                  />
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#9AA5B1]/20 pt-5">
                <p className="font-mono text-xs text-[#F5B700]">
                  {COMPANY_INFO.certificationsPlaceholder}
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="btn-flare-primary inline-flex min-h-[42px] items-center gap-2 rounded-md px-5 py-2 text-xs uppercase tracking-wider"
                >
                  Contact QHSE Desk
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
