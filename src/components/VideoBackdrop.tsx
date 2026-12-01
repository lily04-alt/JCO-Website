import { useEffect, useRef, useState } from 'react';
import type { MediaAsset } from '../types/jco';
import { getMediaPlaybackMode } from '../utils/rfqLogic';

export type OverlayVariant = 'dark-hero' | 'navy-scrim' | 'subtle-card' | 'calm-contact' | 'rfq-header';

interface VideoBackdropProps {
  asset: MediaAsset;
  eager?: boolean;
  overlayVariant?: OverlayVariant;
  className?: string;
}

const OVERLAY_CLASSES: Record<OverlayVariant, string> = {
  'dark-hero':
    'bg-gradient-to-r from-[#0A0D12]/90 via-[#0B1626]/72 to-[#0A0D12]/45',
  'navy-scrim':
    'bg-gradient-to-r from-[#0B1626]/92 via-[#0B1626]/78 to-[#0A0D12]/65',
  'subtle-card':
    'bg-gradient-to-t from-[#0A0D12]/85 via-[#0B1626]/35 to-transparent',
  'calm-contact':
    'bg-gradient-to-r from-[#0B1626]/92 via-[#0B1626]/84 to-[#0A0D12]/78',
  'rfq-header':
    'bg-gradient-to-r from-[#0B1626]/94 via-[#0B1626]/88 to-[#122136]/82',
};

export function VideoBackdrop({
  asset,
  eager = false,
  overlayVariant = 'navy-scrim',
  className = '',
}: VideoBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isVisible, setIsVisible] = useState(eager);
  const [hasVideoError, setHasVideoError] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isCompactMobile, setIsCompactMobile] = useState(false);
  const [saveData, setSaveData] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mobileQuery = window.matchMedia('(max-width: 639px)');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;

    const syncPreferences = () => {
      setPrefersReducedMotion(motionQuery.matches);
      setIsCompactMobile(mobileQuery.matches);
      setSaveData(Boolean(connection?.saveData));
    };

    syncPreferences();
    motionQuery.addEventListener('change', syncPreferences);
    mobileQuery.addEventListener('change', syncPreferences);

    return () => {
      motionQuery.removeEventListener('change', syncPreferences);
      mobileQuery.removeEventListener('change', syncPreferences);
    };
  }, []);

  useEffect(() => {
    if (eager || isVisible) {
      return;
    }
    const target = containerRef.current;
    if (!target || typeof IntersectionObserver === 'undefined') {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '220px 0px' }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [eager, isVisible]);

  const playbackMode = getMediaPlaybackMode({
    prefersReducedMotion,
    saveData,
    hasVideoError,
    isCompactMobile: !eager && isCompactMobile,
  });

  useEffect(() => {
    const videoEl = videoRef.current;
    if (!videoEl || playbackMode !== 'video' || !isVisible) {
      return;
    }
    const playPromise = videoEl.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        // Browser autoplay policy blocked playback; poster remains visible underneath.
      });
    }
  }, [playbackMode, isVisible, asset.mp4]);

  return (
    <div
      ref={containerRef}
      data-media-id={asset.id}
      data-media-state={playbackMode === 'video' && isVisible ? 'video' : 'poster'}
      className={`absolute inset-0 overflow-hidden bg-[#0A0D12] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <img
        src={asset.poster}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: asset.objectPosition ?? 'center center' }}
      />

      {playbackMode === 'video' && isVisible && (
        <video
          ref={videoRef}
          key={asset.id}
          autoPlay
          muted
          loop
          playsInline
          preload={eager ? 'auto' : 'metadata'}
          poster={asset.poster}
          onError={() => setHasVideoError(true)}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: asset.objectPosition ?? 'center center' }}
        >
          <source src={asset.mp4} type="video/mp4" />
          <source src={asset.webm} type="video/webm" />
        </video>
      )}

      <div className={`absolute inset-0 ${OVERLAY_CLASSES[overlayVariant]}`} />
    </div>
  );
}
