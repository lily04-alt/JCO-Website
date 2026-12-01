import { motion, useReducedMotion } from 'motion/react';

/**
 * Live Animated Industrial Procurement & Supply-Chain Backdrop for the RFQ Portal.
 * Renders subtle animated logistics corridors, pressure/flow nodes, rotating
 * mechanical valve gears, and a blueprint coordinate matrix behind frosted forms.
 */
export function ProcurementLiveBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      data-testid="procurement-live-backdrop"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {/* Refinery Night Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0A0F1A 0%, #101827 52%, #141B26 100%)',
        }}
      />

      {/* Precision Blueprint Cyan Grid */}
      <div
        className="absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(79, 195, 247, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(79, 195, 247, 0.08) 1px, transparent 1px), linear-gradient(to right, rgba(154, 165, 177, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(154, 165, 177, 0.035) 1px, transparent 1px)',
          backgroundSize: '88px 88px, 88px 88px, 22px 22px, 22px 22px',
        }}
      />

      {/* Animated SVG Supply-Chain Conduits, Rotating Valve Gear & Logistics Nodes */}
      <svg
        viewBox="0 0 1440 840"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        {/* Slowly Rotating Engineering Flange / Gear Emblem (Top Right) */}
        <motion.g
          style={{ transformOrigin: '1255px 155px' }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 48, repeat: Infinity, ease: 'linear' }}
          opacity="0.28"
        >
          <circle cx="1255" cy="155" r="88" stroke="#4FC3F7" strokeWidth="2" strokeDasharray="10 8" />
          <circle cx="1255" cy="155" r="58" stroke="#9AA5B1" strokeWidth="1.5" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => {
            const rad = (angle * Math.PI) / 180;
            const bx = 1255 + Math.cos(rad) * 73;
            const by = 155 + Math.sin(rad) * 73;
            return <circle key={angle} cx={bx} cy={by} r="4.5" fill="#4FC3F7" />;
          })}
        </motion.g>

        {/* Secondary Intermeshed Gear (Bottom Left) */}
        <motion.g
          style={{ transformOrigin: '145px 690px' }}
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 56, repeat: Infinity, ease: 'linear' }}
          opacity="0.26"
        >
          <circle cx="145" cy="690" r="96" stroke="#4FC3F7" strokeWidth="2" strokeDasharray="12 8" />
          <circle cx="145" cy="690" r="64" stroke="#F26B1D" strokeWidth="1.5" />
          <circle cx="145" cy="690" r="24" stroke="#9AA5B1" strokeWidth="1.5" />
        </motion.g>

        {/* Supply-Chain Piping Conduits */}
        <path
          d="M 0 185 H 360 L 420 245 H 980 L 1050 185 H 1440"
          stroke="#4FC3F7"
          strokeOpacity="0.24"
          strokeWidth="2.5"
        />
        <path
          d="M 0 585 H 290 L 350 520 H 1090 L 1150 585 H 1440"
          stroke="#F26B1D"
          strokeOpacity="0.22"
          strokeWidth="2.2"
        />

        {/* Logistics Hub Nodes */}
        {[
          { x: 360, y: 185 },
          { x: 980, y: 245 },
          { x: 350, y: 520 },
          { x: 1090, y: 520 },
        ].map((pt, idx) => (
          <g key={idx}>
            <circle cx={pt.x} cy={pt.y} r="7" fill="#141B26" stroke="#4FC3F7" strokeWidth="2" opacity="0.8" />
            <circle cx={pt.x} cy={pt.y} r="2.5" fill="#F26B1D" opacity="0.9" />
          </g>
        ))}

        {/* Moving Supply-Order Particles Along Conduits */}
        {!prefersReducedMotion && (
          <>
            <motion.circle
              cx={0}
              cy={185}
              r="5"
              fill="#F26B1D"
              initial={{ cx: 0, cy: 185, opacity: 0 }}
              animate={{
                cx: [0, 360, 420, 980, 1050, 1440],
                cy: [185, 185, 245, 245, 185, 185],
                opacity: [0, 0.9, 0.9, 0.9, 0.9, 0],
              }}
              transition={{ duration: 7.5, repeat: Infinity, ease: 'linear' }}
            />
            <motion.circle
              cx={1440}
              cy={585}
              r="4.5"
              fill="#4FC3F7"
              initial={{ cx: 1440, cy: 585, opacity: 0 }}
              animate={{
                cx: [1440, 1150, 1090, 350, 290, 0],
                cy: [585, 585, 520, 520, 585, 585],
                opacity: [0, 0.9, 0.9, 0.9, 0.9, 0],
              }}
              transition={{ duration: 8.2, delay: 1.2, repeat: Infinity, ease: 'linear' }}
            />
          </>
        )}
      </svg>

      {/* Soft Radial Refinery-Night Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 78% 72% at 50% 45%, rgba(31,58,95,0.18) 0%, rgba(10,15,26,0.45) 100%)',
        }}
      />
    </div>
  );
}
