import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  theme?: 'dark' | 'light';
  action?: ReactNode;
}

export function SectionHeader({
  eyebrow,
  title,
  lead,
  theme = 'dark',
  action,
}: SectionHeaderProps) {
  const isLight = theme === 'light';

  return (
    <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div className="max-w-3xl">
        <p
          className={`font-mono text-xs font-semibold uppercase tracking-[0.14em] ${
            isLight ? 'text-[#1F3A5F]' : 'text-[#4FC3F7]'
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`mt-2 font-display text-[2rem] font-bold uppercase leading-[1.08] tracking-tight sm:text-[2.65rem] ${
            isLight ? 'text-[#0A0F1A]' : 'text-[#E8ECF0]'
          }`}
        >
          {title}
        </h2>
        {lead && (
          <p
            className={`mt-3 max-w-2xl text-base leading-[1.65] ${
              isLight ? 'text-[#4B5B6B]' : 'text-[#9AA5B1]'
            }`}
          >
            {lead}
          </p>
        )}
      </div>

      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
