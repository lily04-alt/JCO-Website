import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CheckCircle2,
  FileSpreadsheet,
  Info,
  ShieldCheck,
  Wrench,
  X,
} from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  AnimatedStatCounter,
  ExplodedValveGraphic,
  PressureGaugeDial,
  PressureGaugeScrollIndicator,
  RotatingGearsGraphic,
  ServiceVectorIcon,
  TankCrossSectionGraphic,
  TechnicalAnnotationCallout,
} from '../components/graphics/EngineeringDiagrams';
import { HomepageRefineryBackdrop } from '../components/graphics/HomepageRefineryBackdrop';
import { ProcessPipeTimeline } from '../components/graphics/ProcessPipeTimeline';
import { MagneticButton } from '../components/MagneticButton';
import { TrustMarquee } from '../components/TrustMarquee';
import { IMAGES } from '../data/images';
import {
  ABOUT_POSITIONING,
  COMPANY_INFO,
  EQUIPMENT_ITEMS,
  INDUSTRIES_LIST,
  SERVICES_LIST,
} from '../data/jcoContent';
import type { IndustryItem, PageSlug, ServiceItem } from '../types/jco';
import { getEquipmentForIndustry, getEquipmentForService } from '../utils/rfqLogic';

interface HomePageProps {
  onNavigate: (page: PageSlug, serviceId?: string | null) => void;
}

const HERO_HEADLINE_WORDS =
  'Connecting Industrial Requirements with Equipment, Technical Supplies and Project Support.'.split(
    ' '
  );

export function HomePage({ onNavigate }: HomePageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeAboutPanelId, setActiveAboutPanelId] = useState<string>(
    ABOUT_POSITIONING.infoPanels[0]?.id ?? 'corporate-profile'
  );
  const [selectedIndustry, setSelectedIndustry] = useState<IndustryItem | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
        setSelectedIndustry(null);
      }
    };
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, []);

  const scrollToServices = () => {
    const el = document.getElementById('our-services');
    if (el) {
      el.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const activeAboutPanel =
    ABOUT_POSITIONING.infoPanels.find((panel) => panel.id === activeAboutPanelId) ??
    ABOUT_POSITIONING.infoPanels[0];

  const serviceEquipment = selectedService
    ? getEquipmentForService(EQUIPMENT_ITEMS, selectedService.id)
    : [];

  const industryEquipment = selectedIndustry
    ? getEquipmentForIndustry(EQUIPMENT_ITEMS, selectedIndustry.id)
    : [];

  return (
    <div className="relative min-h-screen overflow-x-clip bg-transparent">
      {/* Continuous Layered Parallax Animated Refinery & Engineering Backdrop */}
      <HomepageRefineryBackdrop />

      <div className="relative z-10 bg-transparent">
        {/* =========================================================================
            LAYOUT 1: HOMEPAGE INTRODUCTION (100% Transparent Text Backgrounds)
           ========================================================================= */}
        <section
          aria-labelledby="home-hero-heading"
          className="relative flex min-h-[560px] items-center border-b border-[#9AA5B1]/20 bg-transparent py-16 text-[#E8ECF0] sm:min-h-[620px] sm:py-24"
        >
          <div className="mx-auto w-full max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8">
            <div className="max-w-4xl bg-transparent">
              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.16em] text-[#4FC3F7]"
              >
                {COMPANY_INFO.legalName} · RC {COMPANY_INFO.rcNumber} · Lagos, Nigeria
              </motion.p>

              {/* Word-by-Word Mask/Slide-Up Headline Reveal */}
              <h1
                id="home-hero-heading"
                className="mt-4 bg-transparent font-display text-3xl font-extrabold uppercase leading-[1.03] tracking-[-0.02em] text-[#E8ECF0] sm:text-5xl lg:text-[3.7rem]"
              >
                {HERO_HEADLINE_WORDS.map((word, index) => (
                  <span
                    key={`${word}-${index}`}
                    className="mr-[0.24em] inline-block overflow-hidden bg-transparent align-bottom"
                  >
                    <motion.span
                      className="inline-block bg-transparent"
                      initial={prefersReducedMotion ? false : { y: '110%', opacity: 0 }}
                      animate={{ y: '0%', opacity: 1 }}
                      transition={{
                        duration: 0.62,
                        delay: prefersReducedMotion ? 0 : index * 0.045,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      {word}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-4 max-w-2xl bg-transparent font-display text-xl font-bold tracking-tight text-[#4FC3F7] sm:text-2xl"
              >
                Through Reliable Procurement and Project Solutions.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : 0.56,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-3 max-w-2xl bg-transparent text-sm font-medium leading-relaxed text-[#9AA5B1] sm:text-base"
              >
                Supporting Nigeria’s energy, refining, power, and industrial operators with verified
                equipment supply, mechanical maintenance, structural fabrication, NDT integrity
                testing, protective coating, and bulk storage tank support.
              </motion.p>

              {/* Two Magnetic Hero CTAs + Pressure Gauge Scroll Indicator */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.65,
                  delay: prefersReducedMotion ? 0 : 0.68,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="mt-8 flex flex-wrap items-center gap-4 bg-transparent"
              >
                <MagneticButton
                  onClick={scrollToServices}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md border-2 border-[#E8ECF0]/85 bg-transparent px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] whitespace-nowrap sm:w-auto"
                >
                  <span>Our Services</span>
                  <ArrowDown className="h-4 w-4 text-[#F26B1D]" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  onClick={() => onNavigate('rfq')}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2.5 rounded-md border-2 border-[#F26B1D] bg-transparent px-7 py-3 text-sm font-bold uppercase tracking-wider text-[#E8ECF0] hover:text-[#F5B700] whitespace-nowrap sm:w-auto"
                >
                  <FileSpreadsheet className="h-4 w-4 text-[#F26B1D]" aria-hidden="true" />
                  <span>Request a Quote</span>
                </MagneticButton>

                <PressureGaugeScrollIndicator onClick={scrollToServices} />
              </motion.div>
            </div>
          </div>
        </section>

        {/* OUR SERVICES: Exclusively JCO's 7 Services (01–07) on Transparent Surfaces */}
        <section
          id="our-services"
          aria-labelledby="our-services-heading"
          className="border-b border-[#9AA5B1]/20 bg-transparent py-16 text-[#E8ECF0] sm:py-20"
        >
          <div className="mx-auto max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-6 rounded-xl border border-[#9AA5B1]/25 bg-transparent p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8"
            >
              <div className="max-w-3xl bg-transparent">
                <p className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F26B1D]">
                  01 · Core Technical Capabilities (01–07)
                </p>
                <h2
                  id="our-services-heading"
                  className="mt-1.5 bg-transparent font-display text-3xl font-extrabold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl"
                >
                  Our Services
                </h2>
                <p className="mt-2 bg-transparent text-sm font-medium leading-relaxed text-[#9AA5B1] sm:text-base">
                  Seven dedicated procurement, engineering support, inspection, protective coating,
                  logistics, and storage tank disciplines delivered to industrial specifications.
                </p>
              </div>

              <div className="flex items-center gap-4 bg-transparent shrink-0">
                <RotatingGearsGraphic className="hidden h-20 w-24 sm:block" />
                <button
                  type="button"
                  onClick={() => onNavigate('services')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-md border border-[#9AA5B1]/30 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] hover:text-[#F5B700] whitespace-nowrap transition-colors"
                >
                  Full Services Directory
                  <ArrowRight className="h-3.5 w-3.5 text-[#F26B1D]" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-6 bg-transparent md:grid-cols-2 lg:grid-cols-3">
              {SERVICES_LIST.map((srv, idx) => {
                const photo = IMAGES[srv.imageId];
                const featuredEquipment = getEquipmentForService(EQUIPMENT_ITEMS, srv.id)[0];
                const eqPhoto = featuredEquipment?.imageId
                  ? IMAGES[featuredEquipment.imageId]
                  : null;
                const isLastSeventh = idx === SERVICES_LIST.length - 1;

                return (
                  <motion.article
                    key={srv.id}
                    data-testid={`home-service-card-${srv.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : (idx % 3) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`service-card-3d group flex flex-col overflow-hidden rounded-xl border border-[#9AA5B1]/25 bg-transparent hover:border-[#F26B1D] ${
                      isLastSeventh ? 'md:col-span-2 lg:col-span-3 lg:grid lg:grid-cols-12' : ''
                    }`}
                  >
                    {/* Unique Service Photograph */}
                    <div
                      className={`relative overflow-hidden bg-transparent ${
                        isLastSeventh
                          ? 'aspect-[16/9] lg:col-span-5 lg:aspect-auto lg:min-h-[280px]'
                          : 'aspect-[16/9] w-full'
                      }`}
                    >
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/85 via-[#0A0F1A]/20 to-transparent" />
                    </div>

                    {/* Transparent Service Text Body, Animated Draw-In Icon & Equipment Preview */}
                    <div
                      className={`flex flex-1 flex-col justify-between bg-transparent p-6 ${
                        isLastSeventh ? 'lg:col-span-7 lg:p-8' : ''
                      }`}
                    >
                      <div className="bg-transparent">
                        <div className="mb-2 flex items-center justify-between gap-2 bg-transparent">
                          <span className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F26B1D] tabular-nums">
                            Service {srv.index}
                          </span>
                          <ServiceVectorIcon variant={srv.graphicVariant} />
                        </div>

                        <h3 className="bg-transparent font-display text-2xl font-bold uppercase leading-snug text-[#E8ECF0]">
                          {srv.title}
                        </h3>
                        <p className="mt-2 bg-transparent text-sm font-medium leading-relaxed text-[#9AA5B1]">
                          {srv.summary}
                        </p>

                        {/* Photographed Equipment Preview Involved in Service */}
                        {featuredEquipment && eqPhoto && (
                          <div className="mt-4 flex items-center gap-3 rounded-lg border border-[#9AA5B1]/20 bg-transparent p-2.5">
                            <img
                              src={eqPhoto.src}
                              alt={eqPhoto.alt}
                              referrerPolicy="no-referrer"
                              loading="lazy"
                              className="h-12 w-16 shrink-0 rounded object-cover"
                            />
                            <div className="min-w-0 bg-transparent">
                              <p className="bg-transparent font-mono text-[10px] font-bold uppercase tracking-wider text-[#4FC3F7]">
                                Key Equipment · {featuredEquipment.code}
                              </p>
                              <p className="line-clamp-2 bg-transparent text-xs font-bold leading-snug text-[#E8ECF0]">
                                {featuredEquipment.name}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#9AA5B1]/20 bg-transparent pt-4">
                        <span className="bg-transparent font-mono text-[11px] font-semibold text-[#4FC3F7]">
                          {srv.equipmentList.slice(0, 2).join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedService(srv)}
                          aria-label={`Explore ${srv.title}`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#9AA5B1]/35 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] hover:text-[#F5B700] transition-colors shrink-0"
                        >
                          <span>Explore</span>
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            SIGNATURE ENGINEERING TELEMETRY & SCHEMATICS (Transparent Showcase)
           ========================================================================= */}
        <section
          aria-labelledby="engineering-telemetry-heading"
          className="border-b border-[#9AA5B1]/20 bg-transparent py-16 text-[#E8ECF0] sm:py-20"
        >
          <div className="mx-auto max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 bg-transparent sm:flex-row sm:items-end sm:justify-between"
            >
              <div className="max-w-3xl bg-transparent">
                <p className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F26B1D]">
                  Engineering Verification &amp; Mechanical Diagnostics
                </p>
                <h2
                  id="engineering-telemetry-heading"
                  className="mt-1.5 bg-transparent font-display text-3xl font-extrabold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl"
                >
                  Asset Integrity &amp; Component Readiness
                </h2>
              </div>
              <RotatingGearsGraphic className="h-20 w-28 shrink-0" />
            </motion.div>

            {/* Interactive SVG Engineering Schematics + Technical Annotation Callouts */}
            <div className="mt-8 grid grid-cols-1 gap-6 bg-transparent lg:grid-cols-2">
              <div className="space-y-3 bg-transparent">
                <TechnicalAnnotationCallout
                  code="VALVE // ASME B16.34"
                  label="Exploded Fit-Up & Flange Alignment"
                />
                <ExplodedValveGraphic transparent />
              </div>

              <div className="space-y-3 bg-transparent">
                <TechnicalAnnotationCallout
                  code="TANK // API 653"
                  label="Shell NDT Scan & Coating Layers"
                />
                <TankCrossSectionGraphic transparent />
              </div>
            </div>

            {/* Pressure Gauge Dials Sweeping on Scroll + Animated Stat Counters */}
            <div className="mt-8 grid grid-cols-1 gap-5 bg-transparent md:grid-cols-3">
              <PressureGaugeDial
                transparent
                label="Permit-to-Work & Pre-Dispatch QA Discipline"
                readingLabel="100% PTW"
                targetPercent={92}
                accent="orange"
              />
              <PressureGaugeDial
                transparent
                label="Ultrasonic NDT & Valve Class Traceability"
                readingLabel="ASME / API"
                targetPercent={86}
                accent="cyan"
              />
              <PressureGaugeDial
                transparent
                label="Multi-Coat Epoxy Barrier & DFT Verification"
                readingLabel="DFT QA"
                targetPercent={78}
                accent="amber"
              />
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 bg-transparent sm:grid-cols-2 lg:grid-cols-4">
              <AnimatedStatCounter
                target={2019}
                formatComma={false}
                label="Year Incorporated"
                sublabel={`RC ${COMPANY_INFO.rcNumber} · ${COMPANY_INFO.incorporatedDate}`}
              />
              <AnimatedStatCounter
                target={7}
                label="Core Service Disciplines"
                sublabel="Procurement to Storage Tank Support"
              />
              <AnimatedStatCounter
                target={5}
                label="Principal Target Markets"
                sublabel="Energy, Refining, Power & EPC"
              />
              <AnimatedStatCounter
                target={0}
                suffix=" LTI"
                label="LTI Target Metric"
                sublabel="Operational totals: placeholder until supplied"
              />
            </div>
          </div>
        </section>

        {/* =========================================================================
            LAYOUT 2: ABOUT JCO OIL AND GAS SERVICES LIMITED (Transparent)
           ========================================================================= */}
        <section
          id="about-jco"
          aria-labelledby="about-jco-heading"
          className="border-b border-[#9AA5B1]/20 bg-transparent py-16 text-[#E8ECF0] sm:py-20"
        >
          <div className="mx-auto max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-8 bg-transparent lg:grid-cols-12 lg:items-stretch">
              {/* Left Column: Foundation Positioning & Interactive Additional Info Panels */}
              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col justify-between rounded-xl border border-[#9AA5B1]/25 bg-transparent p-7 sm:p-9 lg:col-span-7"
              >
                <div className="bg-transparent">
                  <p className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F26B1D]">
                    02 · Corporate Profile &amp; Positioning
                  </p>
                  <h2
                    id="about-jco-heading"
                    className="mt-2 bg-transparent font-display text-3xl font-extrabold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl"
                  >
                    About JCO Oil and Gas Services Limited
                  </h2>

                  {/* Exact 3 Core Positioning Statements */}
                  <div className="mt-5 space-y-3.5 bg-transparent text-sm leading-relaxed text-[#E8ECF0] sm:text-base">
                    {ABOUT_POSITIONING.leadStatements.map((statement, index) => (
                      <p
                        key={statement}
                        className={
                          index === 0
                            ? 'bg-transparent font-bold text-[#E8ECF0]'
                            : 'bg-transparent font-medium text-[#9AA5B1]'
                        }
                      >
                        {statement}
                      </p>
                    ))}
                  </div>

                  {/* Interactive Additional Information Buttons */}
                  <div className="mt-7 bg-transparent">
                    <p className="bg-transparent font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-[#4FC3F7]">
                      Explore Corporate &amp; Operational Details
                    </p>
                    <div
                      role="tablist"
                      aria-label="About JCO Additional Information"
                      className="mt-2.5 flex flex-wrap gap-2.5 bg-transparent"
                    >
                      {ABOUT_POSITIONING.infoPanels.map((panel, idx) => {
                        const isSelected = panel.id === activeAboutPanel?.id;
                        const Icon =
                          idx === 0 ? Building2 : idx === 1 ? Wrench : ShieldCheck;
                        return (
                          <button
                            key={panel.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveAboutPanelId(panel.id)}
                            className={`inline-flex min-h-[40px] items-center gap-2 rounded-md border bg-transparent px-3.5 py-2 text-xs font-bold uppercase tracking-wide transition-colors ${
                              isSelected
                                ? 'border-2 border-[#F26B1D] text-[#F5B700]'
                                : 'border-[#9AA5B1]/25 text-[#E8ECF0] hover:border-[#4FC3F7]'
                            }`}
                          >
                            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                            <span>{panel.label}</span>
                          </button>
                        );
                      })}
                    </div>

                    {activeAboutPanel && (
                      <div
                        role="tabpanel"
                        aria-label={activeAboutPanel.label}
                        className="mt-4 rounded-lg border border-[#9AA5B1]/20 bg-transparent p-5"
                      >
                        <h3 className="bg-transparent font-display text-xl font-bold uppercase text-[#E8ECF0]">
                          {activeAboutPanel.heading}
                        </h3>
                        <p className="mt-1.5 bg-transparent text-sm font-medium leading-relaxed text-[#9AA5B1]">
                          {activeAboutPanel.summary}
                        </p>
                        <ul className="mt-3.5 grid grid-cols-1 gap-2 bg-transparent sm:grid-cols-2">
                          {activeAboutPanel.points.map((pt) => (
                            <li
                              key={pt}
                              className="flex items-start gap-2 bg-transparent text-xs font-medium leading-relaxed text-[#E8ECF0]"
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4FC3F7]"
                                aria-hidden="true"
                              />
                              <span>{pt}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#9AA5B1]/20 bg-transparent pt-5">
                  <span className="bg-transparent font-mono text-xs font-semibold text-[#4FC3F7]">
                    {COMPANY_INFO.companyType} · RC {COMPANY_INFO.rcNumber} · Inc.{' '}
                    {COMPANY_INFO.incorporatedDate}
                  </span>
                  <div className="flex flex-wrap gap-3 bg-transparent">
                    <button
                      type="button"
                      onClick={() => onNavigate('about')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#9AA5B1]/30 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] hover:text-[#F5B700]"
                    >
                      Company Profile
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate('mandates-qhse')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#4FC3F7]/60 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#4FC3F7] hover:border-[#F26B1D] hover:text-[#F5B700]"
                    >
                      Mandates &amp; QHSE
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </motion.div>

              {/* Right Column: Engineering Supervision Photography + Transparent Registration Readout */}
              <div className="flex flex-col gap-5 bg-transparent lg:col-span-5">
                <figure className="flex flex-1 flex-col overflow-hidden rounded-xl border border-[#9AA5B1]/25 bg-transparent">
                  <div className="relative flex-1 min-h-[290px] overflow-hidden bg-transparent">
                    <img
                      src={IMAGES.epcEngineersSite.src}
                      alt={IMAGES.epcEngineersSite.alt}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: IMAGES.epcEngineersSite.objectPosition }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/85 via-[#0A0F1A]/20 to-transparent" />
                    <div className="absolute right-5 bottom-4 left-5 bg-transparent text-[#E8ECF0]">
                      <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#F5B700]">
                        Nigerian Industrial Contracting · Bariga, Lagos
                      </p>
                      <p className="mt-0.5 text-xs text-[#E8ECF0]/90">
                        {COMPANY_INFO.address}
                      </p>
                    </div>
                  </div>
                  <figcaption className="border-t border-[#9AA5B1]/20 bg-transparent px-5 py-3 font-mono text-xs font-semibold text-[#9AA5B1]">
                    {IMAGES.epcEngineersSite.caption}
                  </figcaption>
                </figure>

                <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#9AA5B1]/25 bg-transparent p-5 text-[#E8ECF0]">
                  <div className="bg-transparent">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4FC3F7]">
                      RC Number
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold tabular-nums text-[#E8ECF0]">
                      {COMPANY_INFO.rcNumber}
                    </p>
                  </div>
                  <div className="bg-transparent">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#4FC3F7]">
                      Incorporated
                    </p>
                    <p className="mt-1 font-display text-2xl font-extrabold text-[#E8ECF0]">
                      {COMPANY_INFO.incorporatedDate}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Process Pipe Timeline Filling Orange as You Scroll */}
            <div className="mt-12 bg-transparent">
              <p className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#4FC3F7]">
                Project Execution Sequence · Pipeline Flow
              </p>
              <ProcessPipeTimeline transparent />
            </div>
          </div>
        </section>

        {/* =========================================================================
            LAYOUT 3: TARGET MARKETS AND INDUSTRIES (5 PRINCIPAL TARGET MARKETS)
           ========================================================================= */}
        <section
          id="target-markets"
          aria-labelledby="target-markets-heading"
          className="border-b border-[#9AA5B1]/20 bg-transparent py-16 text-[#E8ECF0] sm:py-20"
        >
          <div className="mx-auto max-w-7xl bg-transparent px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col gap-4 rounded-xl border border-[#9AA5B1]/25 bg-transparent p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8"
            >
              <div className="max-w-3xl bg-transparent">
                <p className="bg-transparent font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#F26B1D]">
                  03 · Operational Sectors Served
                </p>
                <h2
                  id="target-markets-heading"
                  className="mt-1.5 bg-transparent font-display text-3xl font-extrabold uppercase tracking-tight text-[#E8ECF0] sm:text-4xl"
                >
                  Target Markets and Industries
                </h2>
                <p className="mt-2 bg-transparent text-sm font-medium leading-relaxed text-[#9AA5B1] sm:text-base">
                  Focused industrial procurement, equipment supply, and engineering support across
                  five core energy, petrochemical, power, and construction markets.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 bg-transparent shrink-0">
                <button
                  type="button"
                  onClick={() => onNavigate('equipment')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#9AA5B1]/30 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] hover:text-[#F5B700]"
                >
                  Equipment Directory
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('industries')}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#E8ECF0]/70 bg-transparent px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] hover:text-[#F5B700]"
                >
                  View Sector Breakdown
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </motion.div>

            <div className="mt-8 grid grid-cols-1 gap-6 bg-transparent md:grid-cols-2 lg:grid-cols-6">
              {INDUSTRIES_LIST.map((industry, index) => {
                const photo = industry.imageId
                  ? IMAGES[industry.imageId]
                  : IMAGES.offshoreMarine;
                const colSpanClass = index < 3 ? 'lg:col-span-2' : 'lg:col-span-3';

                return (
                  <motion.article
                    key={industry.id}
                    data-testid={`home-industry-card-${industry.id}`}
                    initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                    whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.65,
                      delay: prefersReducedMotion ? 0 : (index % 3) * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    className={`service-card-3d flex flex-col overflow-hidden rounded-xl border border-[#9AA5B1]/25 bg-transparent hover:border-[#F26B1D] ${colSpanClass}`}
                  >
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-transparent">
                      <img
                        src={photo.src}
                        alt={photo.alt}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-full w-full object-cover"
                        style={{ objectPosition: photo.objectPosition ?? 'center center' }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0A0F1A]/85 via-[#0A0F1A]/20 to-transparent" />
                      <div className="absolute right-4 bottom-3 left-4 flex items-center justify-between gap-2 bg-transparent">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-[#F5B700] tabular-nums">
                          {industry.index} · {industry.shortTag}
                        </span>
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between bg-transparent p-6">
                      <div className="bg-transparent">
                        <h3 className="bg-transparent font-display text-2xl font-bold uppercase leading-snug text-[#E8ECF0]">
                          {industry.title}
                        </h3>
                        <p className="mt-2 bg-transparent text-sm font-medium leading-relaxed text-[#9AA5B1]">
                          {industry.description}
                        </p>
                      </div>

                      <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#9AA5B1]/20 bg-transparent pt-4">
                        <span className="bg-transparent font-mono text-[11px] font-bold text-[#4FC3F7]">
                          {industry.focusAreas[0]}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSelectedIndustry(industry)}
                          aria-label={`View sector relevance for ${industry.title}`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-md border border-[#9AA5B1]/30 bg-transparent px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#E8ECF0] hover:border-[#F26B1D] hover:text-[#F5B700] transition-colors shrink-0"
                        >
                          <Info className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Sector Info</span>
                        </button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =========================================================================
            INFINITE TRUST & CREDENTIAL MARQUEE (Transparent)
           ========================================================================= */}
        <TrustMarquee transparent />
      </div>

      {/* =========================================================================
          SERVICE EXPLORE MODAL / DRAWER (Photographed Equipment + Full Scope)
         ========================================================================= */}
      {selectedService && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-explorer-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1A]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-xl border border-[#9AA5B1]/25 bg-[#141B26] text-[#E8ECF0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#9AA5B1]/20 bg-[#141B26]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F26B1D]">
                  Service {selectedService.index} · Detailed Scope
                </p>
                <h3
                  id="service-explorer-title"
                  className="font-display text-2xl font-extrabold uppercase text-[#E8ECF0] sm:text-3xl"
                >
                  {selectedService.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                aria-label="Close service details"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#9AA5B1]/25 text-[#E8ECF0] hover:bg-[#1F3A5F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
                <div className="overflow-hidden rounded-lg border border-[#9AA5B1]/20 md:col-span-5">
                  <img
                    src={IMAGES[selectedService.imageId].src}
                    alt={IMAGES[selectedService.imageId].alt}
                    referrerPolicy="no-referrer"
                    className="aspect-[4/3] h-full w-full object-cover"
                    style={{
                      objectPosition:
                        IMAGES[selectedService.imageId].objectPosition ?? 'center center',
                    }}
                  />
                </div>
                <div className="md:col-span-7">
                  <p className="text-sm leading-relaxed text-[#9AA5B1] sm:text-base">
                    {selectedService.overview}
                  </p>
                  <h4 className="mt-5 font-display text-lg font-bold uppercase text-[#E8ECF0]">
                    Core Scope &amp; Technical Activities
                  </h4>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#E8ECF0]">
                    {selectedService.capabilities.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F26B1D]"
                          aria-hidden="true"
                        />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 font-mono text-xs text-[#4FC3F7]">
                    Deliverables: {selectedService.deliverables}
                  </p>
                </div>
              </div>

              <div className="mt-7 border-t border-[#9AA5B1]/20 pt-6">
                <h4 className="font-display text-xl font-bold uppercase text-[#E8ECF0]">
                  Associated Equipment &amp; Tooling
                </h4>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {serviceEquipment.map((eq) => {
                    const eqPhoto = eq.imageId ? IMAGES[eq.imageId] : IMAGES.precisionComponents;
                    return (
                      <div
                        key={eq.id}
                        className="flex gap-3.5 rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A] p-3.5"
                      >
                        <img
                          src={eqPhoto.src}
                          alt={eqPhoto.alt}
                          referrerPolicy="no-referrer"
                          className="h-20 w-24 shrink-0 rounded object-cover"
                        />
                        <div className="min-w-0">
                          <p className="font-mono text-[11px] font-semibold text-[#F26B1D]">
                            {eq.code} · {eq.category}
                          </p>
                          <p className="mt-0.5 font-display text-base font-bold uppercase leading-tight text-[#E8ECF0]">
                            {eq.name}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs text-[#9AA5B1]">
                            {eq.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-[#9AA5B1]/20 pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  className="min-h-[40px] rounded-md border border-[#9AA5B1]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#1F3A5F]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const targetId = selectedService.id;
                    setSelectedService(null);
                    onNavigate('services', targetId);
                  }}
                  className="btn-flare-primary inline-flex min-h-[40px] items-center gap-2 rounded-md px-5 py-2 text-xs uppercase tracking-wider"
                >
                  Open Full Specification Page
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================================================
          TARGET MARKET INFO MODAL (Sector Relevance + Matching Equipment)
         ========================================================================= */}
      {selectedIndustry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="industry-explorer-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0F1A]/80 p-4 backdrop-blur-xs"
          onClick={() => setSelectedIndustry(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#9AA5B1]/25 bg-[#141B26] text-[#E8ECF0] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#9AA5B1]/20 bg-[#141B26]/95 px-6 py-4 backdrop-blur-md">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#F26B1D]">
                  Target Market {selectedIndustry.index} · {selectedIndustry.shortTag}
                </p>
                <h3
                  id="industry-explorer-title"
                  className="font-display text-2xl font-extrabold uppercase text-[#E8ECF0]"
                >
                  {selectedIndustry.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedIndustry(null)}
                aria-label="Close sector information"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-[#9AA5B1]/25 text-[#E8ECF0] hover:bg-[#1F3A5F]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="overflow-hidden rounded-lg border border-[#9AA5B1]/20">
                <img
                  src={IMAGES[selectedIndustry.imageId ?? 'offshoreMarine'].src}
                  alt={IMAGES[selectedIndustry.imageId ?? 'offshoreMarine'].alt}
                  referrerPolicy="no-referrer"
                  className="aspect-[16/8] w-full object-cover"
                />
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#9AA5B1] sm:text-base">
                {selectedIndustry.description}
              </p>

              <h4 className="mt-5 font-display text-lg font-bold uppercase text-[#E8ECF0]">
                Core Supply &amp; Support Focus Areas
              </h4>
              <ul className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {selectedIndustry.focusAreas.map((area) => (
                  <li
                    key={area}
                    className="rounded-md border border-[#9AA5B1]/20 bg-[#0A0F1A] px-3.5 py-2.5 text-xs font-semibold text-[#E8ECF0]"
                  >
                    {area}
                  </li>
                ))}
              </ul>

              <h4 className="mt-6 font-display text-lg font-bold uppercase text-[#E8ECF0]">
                Key Sector Equipment Supplied &amp; Supported
              </h4>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
                {industryEquipment.map((eq) => {
                  const eqPhoto = eq.imageId ? IMAGES[eq.imageId] : IMAGES.precisionComponents;
                  return (
                    <div
                      key={eq.id}
                      className="overflow-hidden rounded-lg border border-[#9AA5B1]/20 bg-[#0A0F1A]"
                    >
                      <img
                        src={eqPhoto.src}
                        alt={eqPhoto.alt}
                        referrerPolicy="no-referrer"
                        className="aspect-[16/10] w-full object-cover"
                      />
                      <div className="p-3">
                        <p className="font-mono text-[10px] font-semibold text-[#F26B1D]">
                          {eq.code}
                        </p>
                        <p className="mt-0.5 font-display text-sm font-bold uppercase leading-tight text-[#E8ECF0]">
                          {eq.name}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-6 flex flex-wrap justify-end gap-3 border-t border-[#9AA5B1]/20 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedIndustry(null)}
                  className="min-h-[40px] rounded-md border border-[#9AA5B1]/30 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#E8ECF0] hover:bg-[#1F3A5F]"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedIndustry(null);
                    onNavigate('equipment');
                  }}
                  className="btn-flare-primary inline-flex min-h-[40px] items-center gap-2 rounded-md px-5 py-2 text-xs uppercase tracking-wider"
                >
                  Inspect Full Equipment Directory
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
