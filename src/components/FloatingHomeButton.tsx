import { useEffect, useState } from 'react';
import { Home } from 'lucide-react';
import type { PageSlug } from '../types/jco';

interface FloatingHomeButtonProps {
  activePage: PageSlug;
  onNavigateHome: () => void;
}

export function FloatingHomeButton({ activePage, onNavigateHome }: FloatingHomeButtonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (activePage === 'home') {
      setVisible(false);
      return;
    }
    const handleScroll = () => {
      setVisible(window.scrollY > 280);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activePage]);

  if (activePage === 'home' || !visible) {
    return null;
  }

  return (
    <button
      type="button"
      onClick={onNavigateHome}
      aria-label="Back to Home"
      className="fixed bottom-5 left-4 z-40 inline-flex min-h-[40px] items-center gap-2 rounded-md border border-[#9AA5B1]/30 bg-[#141B26]/95 px-3.5 py-2 text-xs font-semibold text-[#E8ECF0] shadow-lg shadow-black/45 backdrop-blur-md transition-colors hover:border-[#F26B1D] hover:bg-[#1F3A5F] hover:text-[#E8ECF0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4FC3F7] sm:bottom-6 sm:left-6"
    >
      <Home className="h-3.5 w-3.5 shrink-0 text-[#F26B1D]" aria-hidden="true" />
      <span className="whitespace-nowrap">Home</span>
    </button>
  );
}
