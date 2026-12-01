import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Continuous Layered Animated Refinery & Industrial Engineering Backdrop
 * Implements all five signature motion layers across the entire homepage:
 * 1. Faint animated blueprint grid with slowly drifting measurement lines & coordinates
 * 2. Panoramic daylight refinery imagery + SVG line-art refinery skyline with stroke-draw on load
 * 3. Gently flickering Flare Orange flare stack glow
 * 4. Animated product-flow particles moving along pipeline conduits
 * 5. Slow desktop mouse-parallax depth effect
 */
export function HomepageRefineryBackdrop() {
  const prefersReducedMotion = useReducedMotion();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const onMouseMove = (event: MouseEvent) => {
      const nx = (event.clientX / window.innerWidth - 0.5) * 18;
      const ny = (event.clientY / window.innerHeight - 0.5) * 10;
      setParallax({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMouseMove);
  }, [prefersReducedMotion]);

  return (
    <div
      data-testid="homepage-refinery-backdrop"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#0A0F1A]"
      aria-hidden="true"
    >
      {/* Layer 1: Faint Animated Blueprint Cyan Grid & Slowly Drifting Coordinates (GPU Transform) */}
      <motion.div
        animate={prefersReducedMotion ? undefined : { x: [0, 48, 0], y: [0, 24, 0] }}
        transition={{ duration: 42, repeat: Infinity, ease: 'linear' }}
        className="absolute -inset-12 opacity-85"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(79, 195, 247, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(79, 195, 247, 0.08) 1px, transparent 1px), linear-gradient(to right, rgba(154, 165, 177, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(154, 165, 177, 0.035) 1px, transparent 1px)',
          backgroundSize: '96px 96px, 96px 96px, 24px 24px, 24px 24px',
        }}
      />

      {/* Layer 2A: Night-Graded Refinery Facility Panorama (Calibrated for Crisp Transparent Mist White Copy) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1.05, 1.09, 1.05],
                x: [-10 - parallax.x * 0.5, 10 - parallax.x * 0.5, -10 - parallax.x * 0.5],
                y: [-4 - parallax.y * 0.4, 4 - parallax.y * 0.4, -4 - parallax.y * 0.4],
              }
        }
        transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute inset-[-3%] h-[106%] w-[106%] opacity-[0.42]"
      >
        <img
          src="/assets/aistudio/image_8fe207e3.png"
          alt=""
          className="h-full w-full object-cover object-center brightness-[0.38] contrast-[1.16] saturate-[0.72]"
        />
      </motion.div>

      {/* Subtle Refinery-at-Night Atmospheric Glow & Mist */}
      {!prefersReducedMotion && (
        <motion.div
          animate={{ x: ['-4%', '4%', '-4%'], opacity: [0.35, 0.55, 0.35] }}
          transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-x-[-10%] top-0 h-[48%]"
          style={{
            background:
              'radial-gradient(ellipse 46% 65% at 24% 35%, rgba(31,58,95,0.42) 0%, rgba(10,15,26,0) 72%), radial-gradient(ellipse 42% 60% at 72% 28%, rgba(242,107,29,0.16) 0%, rgba(10,15,26,0) 70%)',
          }}
        />
      )}

      {/* Layer 2B + 3 + 4 + 5: Parallax SVG Refinery Line-Art Stroke-Draw, Flickering Flare & Pipeline Flow */}
      <motion.svg
        viewBox="0 0 1440 900"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        animate={prefersReducedMotion ? undefined : { x: -parallax.x * 0.9, y: -parallax.y * 0.7 }}
        transition={{ type: 'spring', stiffness: 45, damping: 24 }}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <radialGradient id="flareGlowGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#F26B1D" stopOpacity="0.82" />
            <stop offset="45%" stopColor="#F5B700" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#F26B1D" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="steamPlumeGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#E8ECF0" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#E8ECF0" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Slowly Drifting Blueprint Measurement Lines & Coordinates */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [-14, 14, -14] }}
          transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.72"
        >
          <line x1="65" y1="145" x2="540" y2="145" stroke="#4FC3F7" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="5 5" />
          <text x="70" y="138" fill="#4FC3F7" fontSize="10" fontFamily="JetBrains Mono, monospace" opacity="0.65">
            GRID // 06°27&apos;N · 03°23&apos;E // LAGOS CORRIDOR
          </text>
          <line x1="880" y1="108" x2="1390" y2="108" stroke="#4FC3F7" strokeOpacity="0.28" strokeWidth="1" strokeDasharray="5 5" />
          <text x="1125" y="101" fill="#4FC3F7" fontSize="10" fontFamily="JetBrains Mono, monospace" opacity="0.65">
            SPEC // ASME B16.5 · API 653
          </text>
        </motion.g>

        {/* SVG Stroke-Draw Refinery Skyline Line Art (Distillation Columns, Tanks, Pipe Racks & Flare Stack) */}
        <g stroke="#4FC3F7" strokeOpacity="0.34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          {/* Tall Flare Stack */}
          <motion.path
            d="M 885 735 L 892 175 L 902 175 L 909 735"
            initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0.15 }}
            animate={{ pathLength: 1, opacity: 0.55 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          />
          {/* Flare Stack Lattice */}
          <motion.path
            d="M 887 640 L 906 580 L 888 520 L 905 460 L 890 400 L 904 340 L 891 270 L 903 210"
            strokeOpacity="0.24"
            strokeWidth="1"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Distillation Columns */}
          <motion.path
            d="M 960 735 L 960 225 Q 982 200 1004 225 L 1004 735 M 952 290 H 1012 M 952 380 H 1012 M 952 470 H 1012"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 1034 735 L 1034 168 Q 1062 138 1090 168 L 1090 735 M 1024 245 H 1100 M 1024 335 H 1100 M 1024 425 H 1100 M 1024 515 H 1100"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.1, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 1118 735 L 1118 280 Q 1138 258 1158 280 L 1158 735"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.7, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Overhead Vapor Interconnects */}
          <motion.path
            d="M 982 212 V 188 H 1034 M 1090 250 H 1138 V 269"
            stroke="#4FC3F7"
            strokeOpacity="0.45"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Cylindrical Storage Tanks */}
          <motion.path
            d="M 1192 735 V 555 Q 1265 524 1338 555 V 735 M 1192 605 H 1338 M 1192 670 H 1338"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M 1354 735 V 585 Q 1396 562 1438 585 V 735"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 1.7, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Pipe Rack Bridge Silhouette */}
          <motion.path
            d="M 0 658 H 890 M 0 676 H 890 M 140 676 V 735 M 340 676 V 735 M 540 676 V 735 M 740 676 V 735"
            strokeOpacity="0.28"
            initial={prefersReducedMotion ? false : { pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 2.0, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          />
        </g>

        {/* Layer 3: Gently Flickering Flare Glow in Flare Orange */}
        {!prefersReducedMotion && (
          <motion.circle
            cx={897}
            cy={158}
            r="52"
            fill="url(#flareGlowGrad)"
            initial={{ cx: 897, cy: 158, opacity: 0.5, scale: 0.9 }}
            animate={{
              opacity: [0.48, 0.92, 0.56, 0.85, 0.48],
              scale: [0.9, 1.22, 0.96, 1.14, 0.9],
            }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
          />
        )}
        <path d="M 891 174 Q 897 140 904 174 Z" fill="#F26B1D" opacity="0.92" />

        {/* Rising Vapor Plumes */}
        {!prefersReducedMotion && (
          <>
            <motion.ellipse
              cx={982}
              cy={420}
              rx="38"
              ry="18"
              fill="url(#steamPlumeGrad)"
              initial={{ cx: 982, cy: 420, opacity: 0.15, scale: 0.8 }}
              animate={{
                cx: [982, 1005, 1032],
                cy: [420, 350, 280],
                opacity: [0.12, 0.32, 0],
                scale: [0.8, 1.35, 1.8],
              }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'easeOut' }}
            />
            <motion.ellipse
              cx={1062}
              cy={370}
              rx="34"
              ry="16"
              fill="url(#steamPlumeGrad)"
              initial={{ cx: 1062, cy: 370, opacity: 0.15, scale: 0.8 }}
              animate={{
                cx: [1062, 1086, 1112],
                cy: [370, 305, 240],
                opacity: [0.12, 0.28, 0],
                scale: [0.8, 1.3, 1.75],
              }}
              transition={{ duration: 8.5, delay: 2, repeat: Infinity, ease: 'easeOut' }}
            />
          </>
        )}

        {/* Layer 4: Pipeline Product-Flow Conduits & Flowing Particles */}
        <path
          d="M 20 644 L 460 644 L 510 612 L 945 612 L 985 644 L 1410 644"
          stroke="#4FC3F7"
          strokeOpacity="0.34"
          strokeWidth="2"
        />
        <path
          d="M 60 704 L 580 704 L 620 676 L 1160 676 L 1192 704 L 1420 704"
          stroke="#F26B1D"
          strokeOpacity="0.34"
          strokeWidth="1.8"
          strokeDasharray="6 6"
        />

        {!prefersReducedMotion && (
          <>
            <motion.circle
              cx={20}
              cy={644}
              r="4.5"
              fill="#F26B1D"
              initial={{ cx: 20, cy: 644, opacity: 0 }}
              animate={{
                cx: [20, 460, 510, 945, 985, 1410],
                cy: [644, 644, 612, 612, 644, 644],
                opacity: [0, 0.95, 0.95, 0.95, 0.95, 0],
              }}
              transition={{ duration: 6.0, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx={20}
              cy={644}
              r="3.5"
              fill="#4FC3F7"
              initial={{ cx: 20, cy: 644, opacity: 0 }}
              animate={{
                cx: [20, 460, 510, 945, 985, 1410],
                cy: [644, 644, 612, 612, 644, 644],
                opacity: [0, 0.85, 0.85, 0.85, 0.85, 0],
              }}
              transition={{ duration: 6.0, delay: 3.0, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx={60}
              cy={704}
              r="4"
              fill="#F5B700"
              initial={{ cx: 60, cy: 704, opacity: 0 }}
              animate={{
                cx: [60, 580, 620, 1160, 1192, 1420],
                cy: [704, 704, 676, 676, 704, 704],
                opacity: [0, 0.9, 0.9, 0.9, 0.9, 0],
              }}
              transition={{ duration: 7.4, delay: 1.2, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}
      </motion.svg>

      {/* Refinery-at-Night Atmospheric Vignette — Keeps Transparent Mist White Ink Crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(10,15,26,0.58) 0%, rgba(15,23,38,0.44) 50%, rgba(10,15,26,0.68) 100%)',
        }}
      />
    </div>
  );
}
