import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { COMPANY_INFO } from '../data/jcoContent';

/**
 * Blast-Door Shutter Wipe Page Transition
 * Triggers exclusively on subsequent route transitions (never blocking first load),
 * closing and opening two brushed gunmetal shutter panels with the JCO emblem in center.
 */
export function BlastDoorTransition({ routeKey }: { routeKey: string }) {
  const prefersReducedMotion = useReducedMotion();
  const prevRouteRef = useRef<string>(routeKey);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prevRouteRef.current === routeKey) {
      return;
    }
    prevRouteRef.current = routeKey;
    if (prefersReducedMotion) {
      return;
    }
    setActive(true);
    const timer = window.setTimeout(() => setActive(false), 540);
    return () => window.clearTimeout(timer);
  }, [routeKey, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <AnimatePresence>
      {active && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[70] flex overflow-hidden"
        >
          {/* Left Gunmetal Blast Door Panel */}
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: ['-100%', '0%', '-100%'] }}
            transition={{ duration: 0.52, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-1/2 border-r-2 border-[#F26B1D] bg-gradient-to-r from-[#0A0F1A] via-[#141B26] to-[#1F3A5F]"
          />

          {/* Right Gunmetal Blast Door Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: ['100%', '0%', '100%'] }}
            transition={{ duration: 0.52, times: [0, 0.45, 1], ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-1/2 border-l-2 border-[#F26B1D] bg-gradient-to-l from-[#0A0F1A] via-[#141B26] to-[#1F3A5F]"
          />

          {/* Center JCO Mark Flash */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: [0, 1, 1, 0], scale: [0.85, 1, 1, 0.92] }}
            transition={{ duration: 0.52, times: [0, 0.35, 0.65, 1] }}
            className="absolute inset-0 flex flex-col items-center justify-center"
          >
            <div className="rounded-md border border-[#F26B1D]/85 bg-[#0A0F1A]/95 px-5 py-2.5 shadow-xl">
              <span className="font-display text-xl font-extrabold uppercase tracking-wider text-[#E8ECF0]">
                {COMPANY_INFO.shortName}
              </span>
              <span className="ml-2.5 font-mono text-[11px] font-semibold text-[#F5B700]">
                RC {COMPANY_INFO.rcNumber}
              </span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
