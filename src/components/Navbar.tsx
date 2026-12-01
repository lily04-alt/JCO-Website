import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Menu, X } from 'lucide-react';
import { COMPANY_INFO } from '../data/jcoContent';
import type { PageSlug } from '../types/jco';
import { NavAnimatedBackdrop } from './graphics/NavAnimatedBackdrop';

interface NavbarProps {
  activePage: PageSlug;
  activeServiceId?: string | null;
  onNavigate: (page: PageSlug, serviceId?: string | null) => void;
  rfqCount: number;
}

/**
 * Utility navigation items that represent distinct standalone sections/tools
 * NOT duplicating the 3 principal homepage layouts (Our Services, About JCO,
 * Target Markets & Industries).
 */
const UTILITY_NAV_LINKS: Array<{ slug: PageSlug; label: string; drawerLabel: string; subtitle: string }> = [
  {
    slug: 'equipment',
    label: 'Equipment',
    drawerLabel: 'Equipment & Instruments Directory',
    subtitle: 'Photographed pumps, valves, compressors, welding & NDT gear',
  },
  {
    slug: 'products',
    label: 'Catalogue',
    drawerLabel: 'Component Supply Catalogue',
    subtitle: 'Filter ANSI flanges, braided hoses, valves & spares',
  },
  {
    slug: 'mandates-qhse',
    label: 'Mandates & QHSE',
    drawerLabel: 'Mandates & QHSE Standards',
    subtitle: 'Active & delivered scopes alongside PTW, PPE & QA controls',
  },
  {
    slug: 'contact',
    label: 'Contact',
    drawerLabel: 'Contact Desk & Lagos Office',
    subtitle: '5 Olatunji Street, Bariga, Lagos · RC 1572769',
  },
];

export function Navbar({
  activePage,
  onNavigate,
  rfqCount,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const drawerWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (drawerWrapperRef.current && !drawerWrapperRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, []);

  const handleNav = (page: PageSlug, serviceId: string | null = null) => {
    setMenuOpen(false);
    onNavigate(page, serviceId);
  };

  return (
    <header
      ref={drawerWrapperRef}
      className={`sticky top-0 z-50 border-b border-[#9AA5B1]/20 bg-[#0A0F1A]/92 backdrop-blur-md transition-all duration-200 ${
        isScrolled ? 'shadow-md shadow-black/40' : ''
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8 transition-all duration-200 ${
          isScrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        {/* Zone 1: Brand Wordmark + RC Registration Badge */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleNav('home');
          }}
          className="flex items-baseline gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4FC3F7]"
        >
          <span className="font-display text-xl font-extrabold uppercase tracking-tight text-[#E8ECF0] hover:text-[#4FC3F7] transition-colors sm:text-2xl">
            {COMPANY_INFO.shortName}
          </span>
          <span className="hidden font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4FC3F7] sm:inline">
            RC {COMPANY_INFO.rcNumber}
          </span>
        </a>

        {/* Zone 2: Non-Duplicate Desktop Utility Links */}
        <nav aria-label="Utility Navigation" className="hidden lg:flex items-center gap-7">
          {UTILITY_NAV_LINKS.map((item) => {
            const isActive = activePage === item.slug;
            return (
              <a
                key={item.slug}
                href={`/${item.slug}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNav(item.slug);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4FC3F7] ${
                  isActive
                    ? 'font-semibold text-[#E8ECF0] after:absolute after:right-0 after:bottom-0 after:left-0 after:h-0.5 after:bg-[#F26B1D]'
                    : 'font-medium text-[#9AA5B1] hover:text-[#E8ECF0]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Accessible 3-Line Hamburger Menu + Single Top-Right Request a Quote Button */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="utility-navigation-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#9AA5B1]/25 bg-[#141B26] text-[#E8ECF0] shadow-xs hover:border-[#F26B1D] hover:bg-[#1F3A5F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4FC3F7]"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <a
            href="/rfq"
            onClick={(e) => {
              e.preventDefault();
              handleNav('rfq');
            }}
            className={`btn-flare-primary inline-flex min-h-[42px] items-center gap-2 rounded-md px-4 py-2 text-xs uppercase tracking-wider whitespace-nowrap shrink-0 sm:px-5 sm:text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4FC3F7] ${
              activePage === 'rfq' ? 'ring-2 ring-[#E8ECF0]' : ''
            }`}
          >
            <span>{rfqCount > 0 ? `Request a Quote (${rfqCount})` : 'Request a Quote'}</span>
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>

      {/* Hamburger Menu Drawer: Only Distinct Utility Destinations (Zero Duplicate Homepage Section Links) */}
      {menuOpen && (
        <nav
          id="utility-navigation-drawer"
          aria-label="Directory & Utility Menu"
          className="relative max-h-[82vh] overflow-y-auto border-t border-[#9AA5B1]/20 bg-[#0A0F1A] p-3 shadow-2xl shadow-black/60"
        >
          <NavAnimatedBackdrop variant="drawer" />

          <div className="relative z-10 mx-auto max-w-4xl rounded-lg border border-[#9AA5B1]/25 bg-[#141B26]/92 p-5 backdrop-blur-md">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[#9AA5B1]/20 pb-3">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4FC3F7]">
                Directories, Enquiries &amp; Corporate Resources
              </p>
              <span className="font-mono text-[11px] text-[#9AA5B1]">
                {COMPANY_INFO.legalName} · RC {COMPANY_INFO.rcNumber}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {UTILITY_NAV_LINKS.map((item) => {
                const isActive = activePage === item.slug;
                return (
                  <a
                    key={item.slug}
                    href={`/${item.slug}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNav(item.slug);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`flex flex-col justify-between rounded-md border p-3.5 transition-colors ${
                      isActive
                        ? 'border-[#F26B1D] bg-[#1F3A5F] text-[#E8ECF0]'
                        : 'border-[#9AA5B1]/20 bg-[#0A0F1A]/85 text-[#E8ECF0] hover:border-[#F26B1D] hover:bg-[#1F3A5F]/45'
                    }`}
                  >
                    <span className="font-display text-lg font-bold uppercase tracking-tight">
                      {item.drawerLabel}
                    </span>
                    <span
                      className={`mt-1 text-xs ${
                        isActive ? 'text-[#E8ECF0]/85' : 'text-[#9AA5B1]'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </a>
                );
              })}

              <a
                href="/rfq"
                onClick={(e) => {
                  e.preventDefault();
                  handleNav('rfq');
                }}
                aria-current={activePage === 'rfq' ? 'page' : undefined}
                className={`sm:col-span-2 flex items-center justify-between gap-4 rounded-md border p-3.5 transition-colors ${
                  activePage === 'rfq'
                    ? 'border-[#F26B1D] bg-[#1F3A5F] text-[#E8ECF0]'
                    : 'border-[#F26B1D]/45 bg-[#0A0F1A]/90 text-[#E8ECF0] hover:border-[#F26B1D] hover:bg-[#1F3A5F]/45'
                }`}
              >
                <div>
                  <span className="font-display text-lg font-bold uppercase tracking-tight">
                    Procurement &amp; Project Enquiries
                  </span>
                  <p
                    className={`mt-0.5 text-xs ${
                      activePage === 'rfq' ? 'text-[#E8ECF0]/85' : 'text-[#9AA5B1]'
                    }`}
                  >
                    Submit itemized bills of materials and technical scope specifications
                    {rfqCount > 0 ? ` (${rfqCount} queued)` : ''}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-[#F26B1D]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
