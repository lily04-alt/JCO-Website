import { COMPANY_INFO } from '../data/jcoContent';
import { TRUST_CLIENTS } from '../data/mandates';

const CERTIFICATION_PLACEHOLDERS = [
  { code: 'CERT-01', label: 'ISO Quality Placeholder (Pending Supply)' },
  { code: 'CERT-02', label: 'NUPRC / Industry Permit Placeholder' },
  { code: 'CERT-03', label: 'NCDMB NOGICJQS Placeholder' },
  { code: 'RC 1572769', label: COMPANY_INFO.legalName },
];

export function TrustMarquee({ transparent = false }: { transparent?: boolean }) {
  const marqueeEntries = [
    ...TRUST_CLIENTS.map((client) => ({ tag: 'COUNTERPART', title: client })),
    ...CERTIFICATION_PLACEHOLDERS.map((cert) => ({ tag: cert.code, title: cert.label })),
  ];

  return (
    <section
      aria-label="Certifications & Operational Counterparts"
      className={`overflow-hidden border-y py-5 ${
        transparent
          ? 'border-[#9AA5B1]/20 bg-transparent'
          : 'border-[#9AA5B1]/20 bg-[#141B26]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
            Operational Counterparts &amp; Credential Placeholders
          </p>
          <span className="font-mono text-[10px] uppercase tracking-wider text-[#9AA5B1]">
            {COMPANY_INFO.certificationsPlaceholder}
          </span>
        </div>
      </div>

      {/* Infinite Smooth Marquee (Grayscale by Default -> Full Color on Hover) */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-8 py-1">
          {[...marqueeEntries, ...marqueeEntries].map((item, idx) => (
            <div
              key={`${item.title}-${idx}`}
              className="group inline-flex items-center gap-3 rounded-md border border-[#9AA5B1]/25 bg-transparent px-4 py-2 grayscale transition-all duration-300 hover:border-[#F26B1D] hover:grayscale-0 shrink-0"
            >
              <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#F26B1D]">
                {item.tag}
              </span>
              <span className="font-display text-base font-bold uppercase tracking-wide text-[#E8ECF0] whitespace-nowrap">
                {item.title}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
