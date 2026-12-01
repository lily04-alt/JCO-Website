import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { PROCESS_STEPS } from '../../data/jcoContent';

export function ProcessPipeTimeline({ transparent = false }: { transparent?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 85%', 'end 45%'],
  });

  const fillScaleX = useTransform(scrollYProgress, [0, 1], [0.08, 1]);

  return (
    <div ref={ref} className="relative mt-8">
      <div
        className={`relative mb-6 hidden h-2.5 w-full overflow-hidden rounded-full border lg:block ${
          transparent
            ? 'border-[#9AA5B1]/25 bg-transparent'
            : 'border-[#9AA5B1]/20 bg-[#0A0F1A]'
        }`}
        aria-hidden="true"
      >
        <motion.div
          className="h-full origin-left bg-gradient-to-r from-[#4FC3F7] via-[#F26B1D] to-[#F5B700]"
          style={prefersReducedMotion ? { scaleX: 1 } : { scaleX: fillScaleX }}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS_STEPS.map((item, idx) => (
          <motion.div
            key={item.step}
            initial={prefersReducedMotion ? undefined : { opacity: 0, y: 14 }}
            whileInView={prefersReducedMotion ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
            className={`rounded-lg border p-4 ${
              transparent
                ? 'border-[#9AA5B1]/25 bg-transparent'
                : 'border-[#9AA5B1]/20 bg-[#141B26] shadow-xs'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.1em] text-[#F5B700] tabular-nums">
                Step {item.step}
              </span>
            </div>
            <h3 className="mt-2 font-display text-xl font-bold uppercase tracking-tight text-[#E8ECF0]">
              {item.title}
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#9AA5B1]">{item.detail}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
