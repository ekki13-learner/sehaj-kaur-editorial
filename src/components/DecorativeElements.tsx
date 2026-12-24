import React from 'react';

interface IconProps {
  className?: string;
}

/** Delicate 4-point editorial sparkle star */
export const EditorialStar: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
    <path d="M12 1.5C12.4 7.4 16.6 11.6 22.5 12C16.6 12.4 12.4 16.6 12 22.5C11.6 16.6 7.4 12.4 1.5 12C7.4 11.6 11.6 7.4 12 1.5Z" />
  </svg>
);

/** Minimalist 5-petal botanical blossom */
export const DelicateBlossom: React.FC<IconProps> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" fill="none" aria-hidden="true" className={className}>
    <g stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 14C18 8 22 4 20 4C18 4 14 8 16 14" />
      <path d="M24.5 17C30.2 14.2 35.2 17 34.8 18.8C34.4 20.6 29.6 22.2 24.5 20.5" />
      <path d="M23 24C26.5 29.2 24 34.5 22.2 34.5C20.4 34.5 17.5 30 19 24.5" />
      <path d="M17 24C12.5 28.5 7.2 27.5 7 25.6C6.8 23.7 10.6 19.6 15.8 20.8" />
      <path d="M15.8 18.2C10.5 16.2 7.2 11.4 8.5 10C9.8 8.6 15 9.8 18.2 14.6" />
      <circle cx="20" cy="19.5" r="2.2" fill="currentColor" fillOpacity="0.35" />
    </g>
  </svg>
);

/** Graceful minimalist floral sprig line-art */
export const FloralSprig: React.FC<IconProps> = ({ className = 'w-20 h-20' }) => (
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
    <path
      d="M24 102C42 78 58 54 92 22"
      stroke="currentColor"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    <path
      d="M52 67C39 62 32 52 34 44C42 46 50 54 52 67Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M59 58C64 44 74 37 82 39C80 47 72 55 59 58Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M39 83C30 79 25 71 27 65C33 67 39 74 39 83Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.08"
    />
    <path
      d="M74 39C74 30 80 24 88 26C86 34 81 39 74 39Z"
      stroke="currentColor"
      strokeWidth="1.1"
      fill="currentColor"
      fillOpacity="0.1"
    />
    <circle cx="94" cy="20" r="3" fill="currentColor" fillOpacity="0.3" />
    <circle cx="88" cy="14" r="1.5" fill="currentColor" fillOpacity="0.45" />
    <circle cx="101" cy="26" r="1.5" fill="currentColor" fillOpacity="0.45" />
  </svg>
);

/** Subtle circular editorial stamp badge */
export const EditorialStamp: React.FC<{ className?: string; label?: string }> = ({
  className = 'w-24 h-24',
  label = 'STRATEGY • CREATIVITY • PRESENCE • ',
}) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <defs>
      <path
        id="stampCirclePath"
        d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
      />
    </defs>
    <text
      fill="currentColor"
      fontSize="8.6"
      fontWeight="600"
      letterSpacing="2.4"
      fontFamily="DM Sans, sans-serif"
    >
      <textPath href="#stampCirclePath" startOffset="0%">
        {label}
      </textPath>
    </text>
  </svg>
);

/** Delicate section eyebrow pill */
export const SectionEyebrow: React.FC<{ children: React.ReactNode; centered?: boolean }> = ({
  children,
  centered = false,
}) => (
  <div
    className={`inline-flex items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8F435D] ${
      centered ? 'justify-center' : ''
    }`}
  >
    <EditorialStar className="h-3 w-3 text-[#D9AEB9]" />
    <span>{children}</span>
    <span className="h-px w-8 bg-[#D9AEB9]" />
  </div>
);
