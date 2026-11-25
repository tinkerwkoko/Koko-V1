import React from 'react';
import { Link } from 'react-router-dom';

interface OrnamentalDividerProps {
  variant?: 'floral' | 'fleuron' | 'double' | 'dotted';
  className?: string;
  label?: string;
}

/**
 * Printed 19th-century book & stationery divider replacing generic horizontal lines.
 */
export const OrnamentalDivider: React.FC<OrnamentalDividerProps> = ({
  variant = 'floral',
  className = '',
  label
}) => {
  if (variant === 'double') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex items-center gap-3 ${className}`}
      >
        <span className="flex-1 h-[4px] border-t border-b border-[#4B3021]/28" />
        <svg
          viewBox="0 0 28 16"
          className="w-6 h-3.5 text-[#762F32]/75 shrink-0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.1"
        >
          <path d="M14 2C11.8 5.2 9 7 4 8c5 1 7.8 2.8 10 6 2.2-3.2 5-5 10-6-5-1-7.8-2.8-10-6Z" />
          <circle cx="14" cy="8" r="1.5" fill="currentColor" />
        </svg>
        <span className="flex-1 h-[4px] border-t border-b border-[#4B3021]/28" />
      </div>
    );
  }

  if (variant === 'dotted') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex items-center gap-3 ${className}`}
      >
        <span className="flex-1 border-t border-dotted border-[#4B3021]/35" />
        <span className="text-[#762F32]/70 text-xs leading-none select-none">❦</span>
        <span className="flex-1 border-t border-dotted border-[#4B3021]/35" />
      </div>
    );
  }

  if (variant === 'fleuron') {
    return (
      <div
        aria-hidden="true"
        className={`w-full flex items-center gap-3.5 ${className}`}
      >
        <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#4B3021]/32 to-[#4B3021]/35" />
        {label ? (
          <span className="font-archive text-[10.5px] tracking-[0.14em] uppercase text-[#6C4D35] px-1">
            {label}
          </span>
        ) : (
          <svg
            viewBox="0 0 42 14"
            className="w-10 h-3.5 text-[#4B3021]/65 shrink-0"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
          >
            <path d="M2 7c5 0 8-4 13-4 2.5 0 4.5 1.8 6 4 1.5-2.2 3.5-4 6-4 5 0 8 4 13 4" strokeLinecap="round" />
            <path d="M2 7c5 0 8 4 13 4 2.5 0 4.5-1.8 6-4 1.5 2.2 3.5 4 6 4 5 0 8-4 13-4" strokeLinecap="round" opacity="0.6" />
            <circle cx="21" cy="7" r="1.7" fill="#762F32" stroke="none" />
          </svg>
        )}
        <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#4B3021]/32 to-[#4B3021]/35" />
      </div>
    );
  }

  // Default: botanical floral sprig divider
  return (
    <div
      aria-hidden="true"
      className={`w-full flex items-center gap-4 ${className}`}
    >
      <span className="flex-1 h-px bg-gradient-to-r from-transparent via-[#4B3021]/28 to-[#4B3021]/38" />
      <svg
        viewBox="0 0 96 22"
        className="w-20 sm:w-24 h-5 text-[#4B3021]/72 shrink-0"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.05"
      >
        {/* Left stem & leaves */}
        <path d="M6 11h26" strokeLinecap="round" opacity="0.65" />
        <path d="M26 11c-3-4-8-5.5-12-4 2.5 3 6.5 4.5 12 4Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M26 11c-3 4-8 5.5-12 4 2.5-3 6.5-4.5 12-4Z" fill="currentColor" fillOpacity="0.12" />
        {/* Central botanical blossom */}
        <path d="M48 3.5C45.8 7 43.2 9.2 39.5 11c3.7 1.8 6.3 4 8.5 7.5 2.2-3.5 4.8-5.7 8.5-7.5-3.7-1.8-6.3-4-8.5-7.5Z" stroke="#762F32" fill="#762F32" fillOpacity="0.12" />
        <circle cx="48" cy="11" r="1.8" fill="#762F32" stroke="none" />
        {/* Right stem & leaves */}
        <path d="M64 11h26" strokeLinecap="round" opacity="0.65" />
        <path d="M70 11c3-4 8-5.5 12-4-2.5 3-6.5 4.5-12 4Z" fill="currentColor" fillOpacity="0.12" />
        <path d="M70 11c3 4 8 5.5 12 4-2.5-3-6.5-4.5-12-4Z" fill="currentColor" fillOpacity="0.12" />
      </svg>
      <span className="flex-1 h-px bg-gradient-to-l from-transparent via-[#4B3021]/28 to-[#4B3021]/38" />
    </div>
  );
};

/**
 * Small engraved botanical sprig placed selectively beside major editorial headings.
 */
export const BotanicalSprig: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 28 28"
    className={`text-[#762F32]/75 shrink-0 ${className}`}
    fill="none"
    stroke="currentColor"
    strokeWidth="1.2"
  >
    <path d="M5 23C10 18 16 12 22 6" strokeLinecap="round" />
    <path d="M12 16C11 11.5 13 8.5 16.5 7.5C16.2 11 15 14 12 16Z" fill="currentColor" fillOpacity="0.12" />
    <path d="M15 13C19.5 12 22.5 13.5 23.5 17C20 17 17 15.8 15 13Z" fill="currentColor" fillOpacity="0.12" />
    <path d="M9 19C7.5 15.5 8.5 13 11 12" strokeLinecap="round" opacity="0.7" />
    <circle cx="22.5" cy="5.5" r="1.4" fill="currentColor" stroke="none" />
  </svg>
);

/**
 * Delicate Victorian bookplate corner flourishes for archival frames & plates.
 */
export const CornerFlourishes: React.FC<{ className?: string }> = ({
  className = 'text-[#4B3021]/38'
}) => (
  <>
    {[
      'top-2 left-2',
      'top-2 right-2 -scale-x-100',
      'bottom-2 left-2 -scale-y-100',
      'bottom-2 right-2 -scale-x-100 -scale-y-100'
    ].map((pos, i) => (
      <svg
        key={i}
        aria-hidden="true"
        viewBox="0 0 20 20"
        className={`pointer-events-none absolute w-3.5 h-3.5 ${pos} ${className}`}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.15"
      >
        <path d="M2 15V4.5C2 3.1 3.1 2 4.5 2H15" strokeLinecap="round" />
        <path d="M5.5 11.5C5.5 8 8 5.5 11.5 5.5" strokeLinecap="round" opacity="0.7" />
        <circle cx="4.8" cy="4.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    ))}
  </>
);

/**
 * Vintage photographic corner mounts for portraits and framed artifact screenshots.
 */
export const PhotoCornerMounts: React.FC = () => (
  <>
    {[
      '-top-1 -left-1',
      '-top-1 -right-1 rotate-90',
      '-bottom-1 -right-1 rotate-180',
      '-bottom-1 -left-1 -rotate-90'
    ].map((pos, i) => (
      <span
        key={i}
        aria-hidden="true"
        className={`pointer-events-none absolute w-3.5 h-3.5 ${pos}`}
      >
        <svg viewBox="0 0 16 16" className="w-full h-full">
          <path d="M0 0H14L0 14V0Z" fill="#4B3021" fillOpacity="0.68" />
          <path d="M1 1H11.5L1 11.5V1Z" fill="none" stroke="#F4EAD6" strokeOpacity="0.35" strokeWidth="0.7" />
        </svg>
      </span>
    ))}
  </>
);

interface ScallopedLabelButtonProps {
  children: React.ReactNode;
  to?: string;
  href?: string;
  target?: string;
  rel?: string;
  title?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  className?: string;
}

/**
 * Distinctive scalloped botanical-label primary button evoking an antique
 * apothecary seal or Victorian printed stationery cartouche.
 */
export const ScallopedLabelButton: React.FC<ScallopedLabelButtonProps> = ({
  children,
  to,
  href,
  target,
  rel,
  title,
  onClick,
  type = 'button',
  disabled,
  className = ''
}) => {
  const inner = (
    <span className="relative inline-flex items-center justify-center gap-2">
      {children}
    </span>
  );

  const wrapperClass = `group/seal relative inline-flex items-center justify-center ${className}`;

  const decorativeHalo = (
    <svg
      aria-hidden="true"
      viewBox="0 0 240 58"
      preserveAspectRatio="none"
      className="pointer-events-none absolute -inset-[5px] w-[calc(100%+10px)] h-[calc(100%+10px)] text-[#4B3021]/45 group-hover/seal:text-[#762F32]/75 transition-colors duration-200"
      fill="none"
      stroke="currentColor"
      strokeWidth="1"
    >
      {/* Subtle scalloped floral cartouche outer hairline */}
      <path
        d="M28 5 C36 1.5, 48 1.5, 56 4 C68 1.5, 84 1.5, 96 4 C108 1.5, 132 1.5, 144 4 C156 1.5, 172 1.5, 184 4 C192 1.5, 204 1.5, 212 5 C228 7, 236 17, 236 29 C236 41, 228 51, 212 53 C204 56.5, 192 56.5, 184 54 C172 56.5, 156 56.5, 144 54 C132 56.5, 108 56.5, 96 54 C84 56.5, 68 56.5, 56 54 C48 56.5, 36 56.5, 28 53 C12 51, 4 41, 4 29 C4 17, 12 7, 28 5 Z"
        strokeDasharray="none"
      />
    </svg>
  );

  if (to) {
    return (
      <Link to={to} title={title} className={wrapperClass}>
        {decorativeHalo}
        <span className="btn-floral-seal">{inner}</span>
      </Link>
    );
  }

  if (href) {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        title={title}
        onClick={onClick}
        className={wrapperClass}
      >
        {decorativeHalo}
        <span className="btn-floral-seal">{inner}</span>
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      title={title}
      className={`${wrapperClass} cursor-pointer disabled:opacity-55 disabled:cursor-not-allowed`}
    >
      {decorativeHalo}
      <span className="btn-floral-seal w-full">{inner}</span>
    </button>
  );
};
