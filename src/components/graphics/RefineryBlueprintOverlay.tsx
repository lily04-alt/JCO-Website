import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * Animated Cloudy Noon Refinery Daylight Backdrop
 * Features overcast sky, softly drifting layered clouds, midday sun haze rays,
 * daytime-shaded refinery distillation columns, storage tanks, pipe racks,
 * gentle flare stack flicker, pipeline product-flow particles, and subtle mouse parallax.
 */
export function RefineryBlueprintOverlay() {
  const prefersReducedMotion = useReducedMotion();
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (prefersReducedMotion) {
      return;
    }
    const handleMouseMove = (e: MouseEvent) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 16;
      const ny = (e.clientY / window.innerHeight - 0.5) * 8;
      setMouseOffset({ x: nx, y: ny });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [prefersReducedMotion]);

  return (
    <div
      className="pointer-events-none absolute inset-0 z-[1] overflow-hidden"
      aria-hidden="true"
    >
      {/* Refinery Night Sky Gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0A0F1A 0%, #101725 48%, #141B26 82%, #1F3A5F 100%)',
        }}
      />

      {/* Subtle Blueprint Coordinate Grid */}
      <div
        className="absolute inset-0 opacity-55"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(79, 195, 247, 0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(79, 195, 247, 0.09) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      {/* Soft Flare Glow Haze */}
      <div
        className="absolute -top-24 right-[14%] h-[420px] w-[420px] rounded-full opacity-45 blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(242, 107, 29, 0.32) 0%, rgba(31, 58, 95, 0.25) 45%, rgba(10, 15, 26, 0) 75%)',
        }}
      />

      {/* Main Parallax SVG Night Refinery Scene */}
      <motion.svg
        viewBox="0 0 1440 720"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        animate={prefersReducedMotion ? undefined : { x: -mouseOffset.x, y: -mouseOffset.y * 0.6 }}
        transition={{ type: 'spring', stiffness: 45, damping: 24 }}
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="sunRayGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4FC3F7" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#0A0F1A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="towerSteel" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#141B26" />
            <stop offset="45%" stopColor="#1F3A5F" />
            <stop offset="100%" stopColor="#0A0F1A" />
          </linearGradient>
          <linearGradient id="tankCylinder" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#141B26" />
            <stop offset="35%" stopColor="#1F3A5F" />
            <stop offset="100%" stopColor="#0A0F1A" />
          </linearGradient>
        </defs>

        {/* Diffused Floodlight Beams */}
        <polygon points="1020,0 1240,0 1400,520 840,520" fill="url(#sunRayGrad)" opacity="0.35" />
        <polygon points="820,0 960,0 1080,520 620,520" fill="url(#sunRayGrad)" opacity="0.22" />

        {/* Back Night Mist Layer */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [-28, 28, -28] }}
          transition={{ duration: 48, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.32"
        >
          <ellipse cx="260" cy="145" rx="220" ry="48" fill="#1F3A5F" />
          <ellipse cx="380" cy="135" rx="160" ry="38" fill="#141B26" />
          <ellipse cx="890" cy="118" rx="260" ry="52" fill="#1F3A5F" />
          <ellipse cx="1040" cy="132" rx="190" ry="42" fill="#141B26" />
          <ellipse cx="1310" cy="160" rx="180" ry="40" fill="#1F3A5F" />
        </motion.g>

        {/* Distant Facility Horizon */}
        <path
          d="M0 570 L680 570 L700 545 L790 545 L810 570 L1440 570 L1440 720 L0 720 Z"
          fill="#0A0F1A"
          opacity="0.85"
        />

        {/* Right-Side Refinery Complex */}
        <g opacity="0.92">
          <line x1="875" y1="570" x2="880" y2="148" stroke="#4FC3F7" strokeOpacity="0.65" strokeWidth="5" />
          <line x1="868" y1="570" x2="878" y2="210" stroke="#9AA5B1" strokeOpacity="0.5" strokeWidth="1.5" />
          <line x1="884" y1="570" x2="882" y2="210" stroke="#9AA5B1" strokeOpacity="0.5" strokeWidth="1.5" />

          {!prefersReducedMotion && (
            <motion.ellipse
              cx="880"
              cy="135"
              rx="15"
              ry="20"
              fill="#F5B700"
              animate={{ opacity: [0.45, 0.9, 0.5, 0.8, 0.45], scaleY: [0.9, 1.2, 0.95, 1.12, 0.9] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <path d="M876 146 Q880 122 885 146 Z" fill="#F26B1D" opacity="0.95" />

          <rect x="935" y="195" width="38" height="375" rx="5" fill="url(#towerSteel)" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.2" />
          {[245, 315, 395, 475].map((y) => (
            <line key={y} x1="927" y1={y} x2="981" y2={y} stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="2" />
          ))}

          <rect x="1002" y="155" width="48" height="415" rx="7" fill="url(#towerSteel)" stroke="#4FC3F7" strokeOpacity="0.5" strokeWidth="1.2" />
          {[210, 278, 355, 435, 505].map((y) => (
            <line key={y} x1="994" y1={y} x2="1058" y2={y} stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="2" />
          ))}

          <rect x="1080" y="255" width="34" height="315" rx="4" fill="url(#towerSteel)" stroke="#4FC3F7" strokeOpacity="0.4" strokeWidth="1.2" />

          <path d="M954 195 L954 175 L1002 175" stroke="#4FC3F7" strokeWidth="2.5" />
          <path d="M1050 225 L1097 225 L1097 255" stroke="#4FC3F7" strokeWidth="2.5" />

          <rect x="1150" y="425" width="122" height="145" rx="3" fill="url(#tankCylinder)" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.3" />
          <path d="M1146 425 Q1211 398 1276 425" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.3" />
          <line x1="1150" y1="455" x2="1272" y2="455" stroke="#4FC3F7" strokeOpacity="0.4" strokeWidth="1" />
          <path d="M1162 430 L1182 475 L1204 520 L1224 570" stroke="#9AA5B1" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 3" />

          <rect x="1296" y="445" width="110" height="125" rx="3" fill="url(#tankCylinder)" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.3" />
          <path d="M1292 445 Q1347 422 1408 445" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.3" />

          <rect x="740" y="495" width="420" height="12" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.35" strokeWidth="1" />
          {[760, 845, 930, 1065, 1140].map((x) => (
            <line key={x} x1={x} y1="507" x2={x} y2="570" stroke="#9AA5B1" strokeOpacity="0.45" strokeWidth="3" />
          ))}

          <line x1="60" y1="570" x2="1400" y2="570" stroke="#4FC3F7" strokeOpacity="0.35" strokeWidth="1.5" />
          <line x1="910" y1="130" x2="910" y2="590" stroke="#4FC3F7" strokeOpacity="0.32" strokeWidth="1" strokeDasharray="4 6" />

          <path
            d="M 540 546 L 835 546 L 860 518 L 1148 518 L 1172 546 L 1430 546"
            stroke="#4FC3F7"
            strokeOpacity="0.55"
            strokeWidth="2.5"
          />

          {!prefersReducedMotion && (
            <>
              <motion.circle
                cx={540}
                cy={546}
                r="4"
                fill="#F26B1D"
                initial={{ cx: 540, cy: 546, opacity: 0 }}
                animate={{
                  cx: [540, 835, 860, 1148, 1172, 1430],
                  cy: [546, 546, 518, 518, 546, 546],
                  opacity: [0, 1, 1, 1, 1, 0],
                }}
                transition={{ duration: 4.8, repeat: Infinity, ease: 'linear' }}
              />
              <motion.circle
                cx={540}
                cy={546}
                r="3"
                fill="#4FC3F7"
                initial={{ cx: 540, cy: 546, opacity: 0 }}
                animate={{
                  cx: [540, 835, 860, 1148, 1172, 1430],
                  cy: [546, 546, 518, 518, 546, 546],
                  opacity: [0, 0.9, 0.9, 0.9, 0.9, 0],
                }}
                transition={{ duration: 4.8, delay: 2.4, repeat: Infinity, ease: 'linear' }}
              />
            </>
          )}
        </g>
      </motion.svg>

      {/* Left-side Refinery Night Scrim */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(90deg, rgba(10,15,26,0.94) 0%, rgba(10,15,26,0.78) 44%, rgba(10,15,26,0.22) 78%, rgba(10,15,26,0.08) 100%)',
        }}
      />
    </div>
  );
}
