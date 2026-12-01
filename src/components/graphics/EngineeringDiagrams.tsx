import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { interpolateStatValue } from '../../utils/rfqLogic';

export function RotatingGearsGraphic({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const rotateA = useTransform(scrollYProgress, [0, 1], [0, 180]);
  const rotateB = useTransform(scrollYProgress, [0, 1], [0, -240]);

  return (
    <div ref={ref} className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 260 220" fill="none" className="h-full w-full">
        <g transform="translate(95 115)">
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : { rotate: rotateA, transformOrigin: '0px 0px' }
            }
          >
            <circle cx="0" cy="0" r="56" stroke="#4FC3F7" strokeOpacity="0.6" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="40" stroke="#9AA5B1" strokeOpacity="0.4" strokeWidth="1.2" strokeDasharray="5 5" />
            <circle cx="0" cy="0" r="14" stroke="#F26B1D" strokeOpacity="0.92" strokeWidth="2.2" />
            {Array.from({ length: 12 }).map((_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              const x1 = Math.cos(angle) * 56;
              const y1 = Math.sin(angle) * 56;
              const x2 = Math.cos(angle) * 68;
              const y2 = Math.sin(angle) * 68;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#4FC3F7"
                  strokeOpacity="0.55"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
              );
            })}
          </motion.g>
        </g>

        <g transform="translate(188 74)">
          <motion.g
            style={
              prefersReducedMotion
                ? undefined
                : { rotate: rotateB, transformOrigin: '0px 0px' }
            }
          >
            <circle cx="0" cy="0" r="34" stroke="#4FC3F7" strokeOpacity="0.6" strokeWidth="1.6" />
            <circle cx="0" cy="0" r="10" stroke="#F5B700" strokeOpacity="0.92" strokeWidth="2" />
            {Array.from({ length: 8 }).map((_, i) => {
              const angle = (i * 45 * Math.PI) / 180;
              const x1 = Math.cos(angle) * 34;
              const y1 = Math.sin(angle) * 34;
              const x2 = Math.cos(angle) * 43;
              const y2 = Math.sin(angle) * 43;
              return (
                <line
                  key={i}
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#9AA5B1"
                  strokeOpacity="0.65"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
              );
            })}
          </motion.g>
        </g>
      </svg>
    </div>
  );
}

export function TankCrossSectionGraphic({ transparent = false }: { transparent?: boolean }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className={`rounded-lg border p-5 ${
        transparent
          ? 'border-[#9AA5B1]/25 bg-transparent'
          : 'border-[#9AA5B1]/20 bg-[#141B26] shadow-xs'
      }`}
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#4FC3F7]">
          Storage Tank Calibration · Shell Inspection
        </span>
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#F26B1D]">
          NDT + Coating QA
        </span>
      </div>
      <svg viewBox="0 0 420 230" fill="none" className="w-full">
        <path d="M 20 190 L 400 190" stroke="#9AA5B1" strokeOpacity="0.45" strokeWidth="1.2" />
        <rect x="85" y="42" width="190" height="148" rx="4" stroke="#F26B1D" strokeOpacity="0.82" strokeWidth="2" strokeDasharray="4 3" />
        <rect x="92" y="48" width="176" height="142" stroke="#E8ECF0" strokeOpacity="0.75" strokeWidth="2" fill="rgba(31,58,95,0.22)" />
        <path d="M 88 48 Q 180 20 272 48" stroke="#E8ECF0" strokeOpacity="0.75" strokeWidth="2" fill="rgba(31,58,95,0.28)" />

        <motion.rect
          x="94"
          y="98"
          width="172"
          height="90"
          fill="#4FC3F7"
          fillOpacity="0.24"
          style={{ transformOrigin: '50% 100%' }}
          initial={{ scaleY: 1 }}
          animate={prefersReducedMotion ? undefined : { scaleY: [1, 1.08, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        />

        {!prefersReducedMotion && (
          <motion.line
            x1="92"
            x2="268"
            y1="56"
            y2="56"
            stroke="#4FC3F7"
            strokeWidth="2.2"
            initial={{ y: 0 }}
            animate={{ y: [0, 126, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}

        <path d="M 272 68 L 312 68 L 325 56" stroke="#9AA5B1" strokeOpacity="0.85" strokeWidth="1.2" />
        <text x="330" y="59" fill="#E8ECF0" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          EPOXY COAT
        </text>

        <path d="M 268 122 L 312 122" stroke="#4FC3F7" strokeOpacity="0.9" strokeWidth="1.2" />
        <text x="318" y="125" fill="#4FC3F7" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          NDT SHELL SCAN
        </text>

        <path d="M 268 175 L 312 175 L 325 186" stroke="#F26B1D" strokeOpacity="0.9" strokeWidth="1.2" />
        <text x="330" y="189" fill="#F5B700" fontSize="9.5" fontFamily="JetBrains Mono, monospace">
          FLOOR SEAL
        </text>
      </svg>
    </div>
  );
}

interface PressureGaugeDialProps {
  label: string;
  readingLabel: string;
  targetPercent: number;
  accent?: 'orange' | 'cyan' | 'amber';
  transparent?: boolean;
}

export function PressureGaugeDial({
  label,
  readingLabel,
  targetPercent,
  accent = 'orange',
  transparent = false,
}: PressureGaugeDialProps) {
  const prefersReducedMotion = useReducedMotion();
  const clamped = Math.max(0, Math.min(100, targetPercent));
  const targetAngle = -115 + (clamped / 100) * 230;
  const strokeColor =
    accent === 'cyan' ? '#4FC3F7' : accent === 'amber' ? '#F5B700' : '#F26B1D';

  return (
    <div
      className={`flex flex-col items-center rounded-lg border p-5 text-center ${
        transparent
          ? 'border-[#9AA5B1]/25 bg-transparent text-[#E8ECF0]'
          : 'border-[#9AA5B1]/20 bg-[#141B26] text-[#E8ECF0]'
      }`}
    >
      <svg viewBox="0 0 120 84" fill="none" className="h-24 w-32" aria-hidden="true">
        <path
          d="M 18 72 A 44 44 0 1 1 102 72"
          stroke="#9AA5B1"
          strokeOpacity="0.24"
          strokeWidth="6"
          strokeLinecap="round"
        />
        <path
          d="M 18 72 A 44 44 0 1 1 102 72"
          pathLength={100}
          stroke={strokeColor}
          strokeOpacity="0.95"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray={`${clamped} 100`}
        />
        <g transform="translate(60 62)">
          <motion.g
            style={{ transformOrigin: '0px 0px' }}
            initial={prefersReducedMotion ? { rotate: targetAngle } : { rotate: -115 }}
            whileInView={{ rotate: targetAngle }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          >
            <circle cx="0" cy="0" r="36" fill="none" stroke="none" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-36"
              stroke="#E8ECF0"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
          </motion.g>
        </g>
        <circle cx="60" cy="62" r="4.5" fill={strokeColor} />
      </svg>
      <p className="mt-1 font-mono text-sm font-semibold text-[#E8ECF0] tabular-nums">
        {readingLabel}
      </p>
      <p className="mt-1 text-xs text-[#9AA5B1]">
        {label}
      </p>
    </div>
  );
}

export function ExplodedValveGraphic({ transparent = false }: { transparent?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'center center'],
  });

  const bonnetY = useTransform(scrollYProgress, [0, 1], [-22, 0]);
  const leftFlangeX = useTransform(scrollYProgress, [0, 1], [-20, 0]);
  const rightFlangeX = useTransform(scrollYProgress, [0, 1], [20, 0]);

  return (
    <div
      ref={ref}
      className={`rounded-lg border p-6 ${
        transparent
          ? 'border-[#9AA5B1]/25 bg-transparent'
          : 'border-[#9AA5B1]/20 bg-[#141B26] shadow-xs'
      }`}
      aria-hidden="true"
    >
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#4FC3F7]">
          Valve Assembly · Exploded Fit-Up
        </span>
        <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#9AA5B1]">
          ASME B16.34
        </span>
      </div>
      <svg viewBox="0 0 420 220" fill="none" className="w-full">
        <motion.g style={prefersReducedMotion ? undefined : { y: bonnetY }}>
          <rect x="172" y="24" width="76" height="8" rx="3" stroke="#F26B1D" strokeWidth="2.2" />
          <line x1="210" y1="32" x2="210" y2="72" stroke="#E8ECF0" strokeWidth="2.5" />
          <rect x="184" y="64" width="52" height="24" rx="2" stroke="#4FC3F7" strokeWidth="1.6" fill="rgba(31,58,95,0.28)" />
        </motion.g>

        <rect x="160" y="92" width="100" height="68" rx="8" stroke="#E8ECF0" strokeOpacity="0.82" strokeWidth="2" fill="rgba(31,58,95,0.24)" />
        <circle cx="210" cy="126" r="18" stroke="#F26B1D" strokeOpacity="0.92" strokeWidth="1.8" strokeDasharray="3 3" />

        <motion.g style={prefersReducedMotion ? undefined : { x: leftFlangeX }}>
          <rect x="95" y="88" width="16" height="76" rx="2" stroke="#4FC3F7" strokeWidth="1.8" fill="rgba(79,195,247,0.14)" />
          <path d="M 111 106 L 154 106 L 154 146 L 111 146" stroke="#9AA5B1" strokeWidth="1.6" />
        </motion.g>

        <motion.g style={prefersReducedMotion ? undefined : { x: rightFlangeX }}>
          <rect x="309" y="88" width="16" height="76" rx="2" stroke="#4FC3F7" strokeWidth="1.8" fill="rgba(79,195,247,0.14)" />
          <path d="M 309 106 L 266 106 L 266 146 L 309 146" stroke="#9AA5B1" strokeWidth="1.6" />
        </motion.g>

        <text x="150" y="196" fill="#E8ECF0" fontSize="10" fontFamily="JetBrains Mono, monospace">
          CLASS 600 RF · RAISED FACE FLANGE
        </text>
      </svg>
    </div>
  );
}

/**
 * Animated scroll indicator shaped like an industrial pressure gauge with sweeping needle.
 */
export function PressureGaugeScrollIndicator({ onClick }: { onClick: () => void }) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label="Scroll to Our Services"
      className="group inline-flex items-center gap-3 rounded-md border border-[#9AA5B1]/30 bg-transparent px-3.5 py-2 text-left hover:border-[#F26B1D] transition-colors"
    >
      <svg viewBox="0 0 44 44" fill="none" className="h-9 w-9 shrink-0" aria-hidden="true">
        <circle cx="22" cy="22" r="19" stroke="#9AA5B1" strokeOpacity="0.45" strokeWidth="1.5" />
        <path
          d="M 10 30 A 15 15 0 1 1 34 30"
          stroke="#4FC3F7"
          strokeOpacity="0.85"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <g transform="translate(22 22)">
          <motion.g
            style={{ transformOrigin: '0px 0px' }}
            initial={{ rotate: -40 }}
            animate={prefersReducedMotion ? { rotate: 35 } : { rotate: [-45, 45, -15, -45] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <circle cx="0" cy="0" r="13" fill="none" stroke="none" />
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="-13"
              stroke="#F26B1D"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
          </motion.g>
        </g>
        <circle cx="22" cy="22" r="2.8" fill="#E8ECF0" />
      </svg>
      <div>
        <span className="block font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-[#F5B700]">
          Gauge // Scroll Down
        </span>
        <span className="block text-xs font-semibold text-[#E8ECF0] group-hover:text-[#4FC3F7]">
          Explore 7 Services
        </span>
      </div>
    </button>
  );
}

/**
 * Technical annotation callout (thin cyan line drawing in + mono label).
 */
export function TechnicalAnnotationCallout({
  code,
  label,
}: {
  code: string;
  label: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="inline-flex items-center gap-2.5" aria-hidden="true">
      <svg viewBox="0 0 48 18" fill="none" className="h-4 w-12 shrink-0">
        <circle cx="4" cy="9" r="3" fill="#4FC3F7" />
        <motion.path
          d="M 7 9 L 28 9 L 46 3"
          stroke="#4FC3F7"
          strokeWidth="1.4"
          initial={prefersReducedMotion ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        />
      </svg>
      <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#4FC3F7]">
        {code} · {label}
      </span>
    </div>
  );
}

/**
 * Animated numeric counter triggered on scroll into view (placeholder metrics clearly marked).
 */
export function AnimatedStatCounter({
  target,
  suffix = '',
  label,
  sublabel,
  formatComma = true,
}: {
  target: number;
  suffix?: string;
  label: string;
  sublabel: string;
  formatComma?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!inView || prefersReducedMotion) {
      if (inView) setDisplayValue(target);
      return;
    }
    let rafId = 0;
    const duration = 550;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      setDisplayValue(interpolateStatValue(target, progress));
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setDisplayValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [inView, prefersReducedMotion, target]);

  const formatted = formatComma ? displayValue.toLocaleString() : String(displayValue);

  return (
    <div
      ref={ref}
      className="rounded-lg border border-[#9AA5B1]/25 bg-transparent px-4 py-4"
    >
      <p className="font-display text-3xl font-extrabold text-[#E8ECF0] tabular-nums sm:text-4xl">
        {formatted}
        <span className="text-[#F26B1D]">{suffix}</span>
      </p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#4FC3F7]">{label}</p>
      <p className="mt-0.5 font-mono text-[10px] text-[#9AA5B1]">{sublabel}</p>
    </div>
  );
}

/**
 * Service card vector icon that draws itself in when scrolled into view.
 */
export function ServiceVectorIcon({ variant }: { variant: string }) {
  const prefersReducedMotion = useReducedMotion();
  const pathData =
    variant === 'tank'
      ? 'M 4 8 Q 12 4 20 8 V 20 H 4 Z M 4 14 H 20'
      : variant === 'inspection'
        ? 'M 11 4 A 7 7 0 1 0 11 18 A 7 7 0 1 0 11 4 M 16 16 L 21 21'
        : variant === 'coating'
          ? 'M 4 19 L 10 13 L 15 18 M 12 11 L 19 4 L 21 6 L 14 13'
          : variant === 'logistics'
            ? 'M 3 7 H 16 V 17 H 3 Z M 16 10 H 20 L 22 13 V 17 H 16'
            : variant === 'piping'
              ? 'M 3 8 H 13 V 16 H 21 M 7 5 V 11 M 17 13 V 19'
              : variant === 'turnaround'
                ? 'M 14.5 6.5 L 17.5 9.5 L 8.5 18.5 L 5.5 15.5 Z M 16 5 L 19 8 M 4 20 L 7 17'
                : 'M 12 7 A 5 5 0 1 0 12 17 A 5 5 0 1 0 12 7 M 12 2 V 5 M 12 19 V 22 M 2 12 H 5 M 19 12 H 22';

  return (
    <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 shrink-0" aria-hidden="true">
      <motion.path
        d={pathData}
        stroke="#F26B1D"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={prefersReducedMotion ? false : { pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  );
}

/**
 * Technical schematic visual used on Equipment cards when no photo is provided.
 */
export function BoltingFlangeSchematic() {
  return (
    <div
      className="relative flex h-full w-full items-center justify-center bg-transparent p-6"
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 200" fill="none" className="relative z-10 h-full w-full max-w-[300px]">
        <rect x="64" y="42" width="38" height="116" rx="3" fill="rgba(31,58,95,0.4)" stroke="#E8ECF0" strokeWidth="2" />
        <rect x="102" y="64" width="10" height="72" fill="#9AA5B1" stroke="#E8ECF0" strokeWidth="1.5" />
        <rect x="118" y="64" width="10" height="72" fill="#9AA5B1" stroke="#E8ECF0" strokeWidth="1.5" />
        <rect x="128" y="42" width="38" height="116" rx="3" fill="rgba(31,58,95,0.4)" stroke="#E8ECF0" strokeWidth="2" />
        <rect x="112" y="58" width="6" height="84" fill="#F26B1D" />
        {[58, 142].map((y) => (
          <g key={y}>
            <line x1="46" y1={y} x2="184" y2={y} stroke="#4FC3F7" strokeWidth="5" />
            <rect x="52" y={y - 7} width="11" height="14" rx="1.5" fill="#E8ECF0" />
            <rect x="167" y={y - 7} width="11" height="14" rx="1.5" fill="#E8ECF0" />
          </g>
        ))}
        <text x="52" y="182" fill="#E8ECF0" fontSize="9" fontFamily="JetBrains Mono, monospace">
          ASTM A193 B7 STUD + SWG SEAL
        </text>
      </svg>
    </div>
  );
}
