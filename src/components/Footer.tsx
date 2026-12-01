import { COMPANY_INFO, SERVICES_LIST } from '../data/jcoContent';
import type { PageSlug } from '../types/jco';

interface FooterProps {
  onNavigate: (page: PageSlug, serviceId?: string | null) => void;
}

const FOOTER_QUICK_LINKS: Array<{ slug: PageSlug; label: string }> = [
  { slug: 'home', label: 'Home' },
  { slug: 'about', label: 'About Us' },
  { slug: 'services', label: 'Technical Services' },
  { slug: 'industries', label: 'Industries Served' },
  { slug: 'equipment', label: 'Equipment & Tooling' },
  { slug: 'mandates-qhse', label: 'Mandates & QHSE' },
  { slug: 'products', label: 'Component Catalogue' },
  { slug: 'contact', label: 'Contact Desk' },
  { slug: 'rfq', label: 'Procurement Enquiries' },
];

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="relative z-10 border-t border-[#9AA5B1]/20 bg-[#0A0F1A] text-[#9AA5B1]">
      <div className="border-b border-[#9AA5B1]/15 bg-[#141B26] py-3.5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#4FC3F7]">
            {COMPANY_INFO.companyType} · RC {COMPANY_INFO.rcNumber} · Incorporated{' '}
            {COMPANY_INFO.incorporatedDate} · Status: {COMPANY_INFO.status}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wider text-[#F5B700]">
            {COMPANY_INFO.certificationsPlaceholder}
          </span>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Col 1: Brand & Exact Corporate Data */}
          <div className="md:col-span-4">
            <p className="font-display text-2xl font-bold uppercase tracking-tight text-[#E8ECF0]">
              {COMPANY_INFO.legalName}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#F5B700]">
              {COMPANY_INFO.tagline}
            </p>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#9AA5B1]">
              Industrial procurement, technical equipment supply, tank recalibration and cleaning,
              NDT inspection, protective coating, supervised fabrication, and logistics support across
              Nigeria.
            </p>
            <p className="mt-4 font-mono text-xs text-[#9AA5B1]">
              RC Number: {COMPANY_INFO.rcNumber} · Incorporated {COMPANY_INFO.incorporatedDate}
            </p>
          </div>

          {/* Col 2: Quick Navigation */}
          <div className="md:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8ECF0]">
              Navigation
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.slug}>
                  <a
                    href={item.slug === 'home' ? '/' : `/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(item.slug);
                    }}
                    className="text-[#9AA5B1] hover:text-[#E8ECF0] transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Technical Service Detail Links */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8ECF0]">
              Technical Services
            </h2>
            <ul className="mt-4 space-y-2 text-sm">
              {SERVICES_LIST.map((srv) => (
                <li key={srv.id}>
                  <a
                    href={`/services/${srv.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate('services', srv.id);
                    }}
                    className="text-[#9AA5B1] hover:text-[#E8ECF0] transition-colors"
                  >
                    {srv.index}. {srv.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Exact Lagos Address, Lowercase Email & Phone Placeholder */}
          <div className="md:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-wider text-[#E8ECF0]">
              {COMPANY_INFO.officeLabel}
            </h2>
            <div className="mt-4 space-y-2.5 text-sm text-[#9AA5B1]">
              <p className="font-medium text-[#E8ECF0]">{COMPANY_INFO.address}</p>
              <p className="font-mono text-xs text-[#4FC3F7]">RC {COMPANY_INFO.rcNumber}</p>
              <p className="pt-1">
                Email:{' '}
                <a
                  href={`mailto:${COMPANY_INFO.email}`}
                  className="text-[#E8ECF0] underline decoration-[#9AA5B1]/40 underline-offset-4 hover:decoration-[#F26B1D]"
                >
                  {COMPANY_INFO.email}
                </a>
              </p>
              <p>
                Phone / WhatsApp:{' '}
                <span className="font-mono text-xs text-[#E8ECF0] tabular-nums">
                  {COMPANY_INFO.phoneDisplay}
                </span>
              </p>
              <p className="text-xs text-[#9AA5B1]">{COMPANY_INFO.hours}</p>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-[#9AA5B1]/15 pt-6 text-xs text-[#9AA5B1] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} (RC {COMPANY_INFO.rcNumber}). All
            rights reserved.
          </p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            5 Olatunji Street, off Ilaje, Bariga, Lagos, Nigeria
          </p>
        </div>
      </div>
    </footer>
  );
}
