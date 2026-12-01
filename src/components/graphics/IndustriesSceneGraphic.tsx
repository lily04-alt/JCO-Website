import { motion, useReducedMotion } from 'motion/react';

interface IndustriesSceneGraphicProps {
  compact?: boolean;
}

/**
 * Rich Panoramic Cloudy-Noon Graphic Depicting Offshore Marine Operations,
 * Tank Farms, Refinery Towers, Gas Processing, and Power Generation.
 */
export function IndustriesSceneGraphic({ compact = false }: IndustriesSceneGraphicProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Refinery-at-Night Gradient Sky */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #0A0F1A 0%, #141B26 52%, #1F3A5F 100%)',
        }}
      />

      <svg
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id="indSeaGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1F3A5F" />
            <stop offset="100%" stopColor="#0A0F1A" />
          </linearGradient>
        </defs>

        {/* Night Atmospheric Drift */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [-24, 24, -24] }}
          transition={{ duration: 42, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.32"
        >
          <ellipse cx="220" cy="82" rx="185" ry="34" fill="#1F3A5F" />
          <ellipse cx="640" cy="68" rx="220" ry="36" fill="#1F3A5F" />
          <ellipse cx="1140" cy="88" rx="230" ry="38" fill="#1F3A5F" />
        </motion.g>

        {/* === LEFT CORRIDOR: OFFSHORE PLATFORM, FPSO & SUPPLY VESSEL === */}
        <g opacity="0.9">
          <rect x="0" y="340" width="540" height="120" fill="url(#indSeaGrad)" opacity="0.82" />

          {/* Offshore Jackup / Fixed Production Platform */}
          <line x1="88" y1="220" x2="88" y2="355" stroke="#4FC3F7" strokeOpacity="0.6" strokeWidth="4" />
          <line x1="158" y1="220" x2="158" y2="355" stroke="#4FC3F7" strokeOpacity="0.6" strokeWidth="4" />
          <line x1="88" y1="265" x2="158" y2="325" stroke="#9AA5B1" strokeOpacity="0.45" strokeWidth="2" />
          <line x1="158" y1="265" x2="88" y2="325" stroke="#9AA5B1" strokeOpacity="0.45" strokeWidth="2" />
          <rect x="74" y="198" width="98" height="28" rx="2" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.7" strokeWidth="1.2" />
          <polygon points="108,198 118,142 128,198" fill="#1F3A5F" stroke="#4FC3F7" strokeOpacity="0.7" strokeWidth="1" />
          <line x1="154" y1="198" x2="195" y2="162" stroke="#F26B1D" strokeWidth="2" />

          {/* Platform flare flicker */}
          {!prefersReducedMotion && (
            <motion.circle
              cx="66"
              cy="168"
              r="7"
              fill="#F5B700"
              animate={{ opacity: [0.35, 0.9, 0.4], scale: [0.9, 1.2, 0.9] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
          <line x1="78" y1="200" x2="66" y2="174" stroke="#9AA5B1" strokeWidth="2" />

          {/* Gently Moving Offshore Supply Vessel */}
          <motion.g
            animate={prefersReducedMotion ? undefined : { x: [-8, 12, -8], y: [0, -2, 0] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          >
            <path d="M235 332 L345 332 L360 315 L252 315 Z" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.5" />
            <rect x="258" y="294" width="32" height="21" fill="#1F3A5F" stroke="#E8ECF0" strokeOpacity="0.6" strokeWidth="1" />
            <rect x="298" y="305" width="38" height="10" fill="#F26B1D" opacity="0.92" />
          </motion.g>

          {/* Animated Ocean Waves */}
          <motion.path
            d="M0 352 Q45 344 90 352 T180 352 T270 352 T360 352 T450 352 T540 352"
            stroke="#4FC3F7"
            strokeOpacity="0.4"
            strokeWidth="2"
            animate={prefersReducedMotion ? undefined : { x: [-24, 0, -24] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
          />
        </g>

        {/* === CENTER: TERMINAL TANK FARM & PIPELINE HEADER === */}
        <g opacity="0.88">
          <rect x="520" y="340" width="920" height="120" fill="#0A0F1A" opacity="0.72" />
          {[
            { x: 545, w: 96, h: 105 },
            { x: 662, w: 108, h: 118 },
            { x: 788, w: 88, h: 96 },
          ].map((tank) => (
            <g key={tank.x}>
              <rect
                x={tank.x}
                y={340 - tank.h}
                width={tank.w}
                height={tank.h}
                rx="2"
                fill="#141B26"
                stroke="#4FC3F7"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <path
                d={`M ${tank.x - 2} ${340 - tank.h} Q ${tank.x + tank.w / 2} ${322 - tank.h} ${tank.x + tank.w + 2} ${340 - tank.h}`}
                fill="#1F3A5F"
                stroke="#4FC3F7"
                strokeOpacity="0.45"
                strokeWidth="1.2"
              />
              <line
                x1={tank.x}
                y1={340 - tank.h * 0.65}
                x2={tank.x + tank.w}
                y2={340 - tank.h * 0.65}
                stroke="#4FC3F7"
                strokeOpacity="0.35"
                strokeWidth="1"
              />
            </g>
          ))}
        </g>

        {/* === RIGHT CORRIDOR: REFINERY, GAS PLANT & POWER GENERATION === */}
        <g opacity="0.9">
          <rect x="945" y="150" width="30" height="190" rx="4" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.5" strokeWidth="1.2" />
          <rect x="992" y="120" width="38" height="220" rx="5" fill="#1F3A5F" stroke="#4FC3F7" strokeOpacity="0.55" strokeWidth="1.2" />
          <circle cx="1105" cy="285" r="40" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.2" />
          <line x1="1082" y1="312" x2="1082" y2="340" stroke="#9AA5B1" strokeWidth="2.5" />
          <line x1="1128" y1="312" x2="1128" y2="340" stroke="#9AA5B1" strokeWidth="2.5" />

          <rect x="1195" y="260" width="120" height="80" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="1220" y="158" width="18" height="102" fill="#1F3A5F" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.2" />
          <rect x="1265" y="158" width="18" height="102" fill="#1F3A5F" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="1.2" />
          {!prefersReducedMotion && (
            <motion.g
              animate={{ y: [0, -10, 0], opacity: [0.22, 0.45, 0.22] }}
              transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ellipse cx="1229" cy="144" rx="18" ry="9" fill="#E8ECF0" />
              <ellipse cx="1274" cy="140" rx="22" ry="10" fill="#E8ECF0" />
            </motion.g>
          )}
        </g>

        {/* Cross-Site Pipeline Conduit */}
        <line x1="360" y1="368" x2="1400" y2="368" stroke="#4FC3F7" strokeOpacity="0.45" strokeWidth="2" />
      </svg>

      {/* Refinery Night Scrim Keeping Foreground Text Crisp & Accessible */}
      <div
        className="absolute inset-0"
        style={{
          background: compact
            ? 'linear-gradient(180deg, rgba(10,15,26,0.9) 0%, rgba(10,15,26,0.82) 65%, rgba(20,27,38,0.94) 100%)'
            : 'linear-gradient(90deg, rgba(10,15,26,0.94) 0%, rgba(10,15,26,0.84) 55%, rgba(20,27,38,0.68) 100%)',
        }}
      />
    </div>
  );
}
