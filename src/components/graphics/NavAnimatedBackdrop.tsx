import { motion, useReducedMotion } from 'motion/react';

interface NavAnimatedBackdropProps {
  variant?: 'dropdown' | 'drawer';
}

/**
 * Animated Industrial Backdrop for Navigation Menu & Mobile Drawer.
 * Renders subtle moving blueprint grid, slowly drifting clouds, interlocking gears,
 * flowing pipelines, and tank-farm skyline behind a frosted-glass content panel.
 */
export function NavAnimatedBackdrop({ variant = 'dropdown' }: NavAnimatedBackdropProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      {/* Refinery Night Gradient Base */}
      <div
        className="absolute inset-0"
        style={{
          background:
            variant === 'dropdown'
              ? 'linear-gradient(135deg, #0A0F1A 0%, #141B26 55%, #1F3A5F 100%)'
              : 'linear-gradient(180deg, #0A0F1A 0%, #141B26 100%)',
        }}
      />

      {/* Slowly Drifting Blueprint Grid */}
      <motion.div
        className="absolute -inset-8 opacity-65"
        animate={prefersReducedMotion ? undefined : { x: [0, 24, 0], y: [0, 12, 0] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(79, 195, 247, 0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(79, 195, 247, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <svg
        viewBox="0 0 640 360"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60"
      >
        {/* Drifting Night Mist */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [-18, 22, -18] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ellipse cx="140" cy="65" rx="110" ry="22" fill="#1F3A5F" opacity="0.35" />
          <ellipse cx="470" cy="82" rx="135" ry="26" fill="#1F3A5F" opacity="0.28" />
        </motion.g>

        {/* Slowly Panning Tank-Farm & Refinery Silhouette */}
        <motion.g
          animate={prefersReducedMotion ? undefined : { x: [-12, 12, -12] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'easeInOut' }}
          opacity="0.45"
        >
          <rect x="40" y="255" width="76" height="80" rx="2" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.35" />
          <path d="M38 255 Q78 238 118 255" fill="#1F3A5F" />
          <rect x="132" y="268" width="66" height="67" rx="2" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.3" />
          <rect x="460" y="175" width="24" height="160" rx="3" fill="#1F3A5F" />
          <rect x="498" y="145" width="28" height="190" rx="4" fill="#141B26" stroke="#4FC3F7" strokeOpacity="0.35" />
          <rect x="542" y="250" width="84" height="85" rx="2" fill="#1F3A5F" />
        </motion.g>

        {/* Rotating Interlocking Industrial Gears */}
        <motion.g
          style={{ originX: '545px', originY: '95px' }}
          animate={prefersReducedMotion ? undefined : { rotate: 360 }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          opacity="0.55"
        >
          <circle cx="545" cy="95" r="32" stroke="#4FC3F7" strokeWidth="1.5" />
          <circle cx="545" cy="95" r="12" stroke="#F26B1D" strokeWidth="1.8" />
          {Array.from({ length: 10 }).map((_, idx) => {
            const angle = (idx * 36 * Math.PI) / 180;
            return (
              <line
                key={idx}
                x1={545 + Math.cos(angle) * 32}
                y1={95 + Math.sin(angle) * 32}
                x2={545 + Math.cos(angle) * 40}
                y2={95 + Math.sin(angle) * 40}
                stroke="#4FC3F7"
                strokeWidth="4"
                strokeLinecap="round"
              />
            );
          })}
        </motion.g>

        <motion.g
          style={{ originX: '482px', originY: '132px' }}
          animate={prefersReducedMotion ? undefined : { rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          opacity="0.45"
        >
          <circle cx="482" cy="132" r="20" stroke="#4FC3F7" strokeWidth="1.4" />
          <circle cx="482" cy="132" r="7" stroke="#F5B700" strokeWidth="1.5" />
          {Array.from({ length: 8 }).map((_, idx) => {
            const angle = (idx * 45 * Math.PI) / 180;
            return (
              <line
                key={idx}
                x1={482 + Math.cos(angle) * 20}
                y1={132 + Math.sin(angle) * 20}
                x2={482 + Math.cos(angle) * 26}
                y2={132 + Math.sin(angle) * 26}
                stroke="#9AA5B1"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            );
          })}
        </motion.g>

        {/* Pipeline with Flowing Product Particles */}
        <path
          d="M 0 305 L 235 305 L 260 280 L 440 280 L 465 305 L 640 305"
          stroke="#4FC3F7"
          strokeOpacity="0.45"
          strokeWidth="2"
        />
        {!prefersReducedMotion && (
          <motion.circle
            cx={0}
            cy={305}
            r="3.5"
            fill="#F26B1D"
            initial={{ cx: 0, cy: 305, opacity: 0 }}
            animate={{
              cx: [0, 235, 260, 440, 465, 640],
              cy: [305, 305, 280, 280, 305, 305],
              opacity: [0, 1, 1, 1, 1, 0],
            }}
            transition={{ duration: 4.2, repeat: Infinity, ease: 'linear' }}
          />
        )}
      </svg>
    </div>
  );
}
