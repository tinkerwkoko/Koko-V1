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
 * Vintage natural-history botanical vine & leaf engravings that grow softly around
 * archival record sections without interfering with typography or interactive targets.
 */
export const BotanicalVineTopRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 180 110"
    className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    fill="none"
  >
    {/* Primary arching walnut-ink stem */}
    <path
      d="M12 96 C38 78, 64 56, 98 44 C124 35, 146 36, 166 20"
      stroke="#4B3021"
      strokeOpacity="0.46"
      strokeWidth="1.15"
      strokeLinecap="round"
    />
    {/* Secondary slender tendril curling outward */}
    <path
      d="M92 46 C112 52, 134 56, 152 49 C161 46, 164 38, 157 35 C151 33, 148 39, 153 42"
      stroke="#5E5B40"
      strokeOpacity="0.42"
      strokeWidth="0.9"
      strokeLinecap="round"
    />
    {/* Upper-left leaf cluster */}
    <path
      d="M44 74 C36 58, 42 41, 56 32 C59 48, 54 63, 44 74 Z"
      stroke="#5E5B40"
      strokeOpacity="0.54"
      strokeWidth="0.95"
      fill="#5E5B40"
      fillOpacity="0.09"
    />
    <path d="M44 74 C48 58, 52 46, 55 34" stroke="#4B3021" strokeOpacity="0.34" strokeWidth="0.7" />
    <path
      d="M66 59 C64 42, 74 26, 90 19 C89 36, 80 51, 66 59 Z"
      stroke="#5E5B40"
      strokeOpacity="0.52"
      strokeWidth="0.95"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <path d="M66 59 C73 45, 81 33, 89 21" stroke="#4B3021" strokeOpacity="0.32" strokeWidth="0.7" />
    {/* Lower-side leaves curving along the upper paper rim */}
    <path
      d="M54 67 C71 67, 86 74, 95 86 C78 86, 63 79, 54 67 Z"
      stroke="#5E5B40"
      strokeOpacity="0.48"
      strokeWidth="0.95"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <path d="M54 67 C68 72, 81 78, 93 85" stroke="#4B3021" strokeOpacity="0.3" strokeWidth="0.65" />
    <path
      d="M110 40 C112 24, 125 14, 141 11 C138 26, 126 36, 110 40 Z"
      stroke="#5E5B40"
      strokeOpacity="0.5"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.09"
    />
    <path d="M110 40 C121 30, 130 21, 139 13" stroke="#4B3021" strokeOpacity="0.3" strokeWidth="0.65" />
    <path
      d="M132 34 C144 26, 158 24, 170 28 C160 36, 146 39, 132 34 Z"
      stroke="#5E5B40"
      strokeOpacity="0.44"
      strokeWidth="0.85"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    {/* Delicate engraved botanical buds */}
    <circle cx="168" cy="18" r="1.9" fill="#762F32" fillOpacity="0.42" />
    <circle cx="96" cy="24" r="1.5" fill="#762F32" fillOpacity="0.36" />
    <circle cx="32" cy="83" r="1.4" fill="#5E5B40" fillOpacity="0.45" />
  </svg>
);

export const BotanicalVineBottomLeft: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 185 95"
    className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    fill="none"
  >
    {/* Graceful trailing stem resting beneath the lower-left archive edge */}
    <path
      d="M14 14 C28 38, 56 58, 96 66 C128 72, 152 67, 174 78"
      stroke="#4B3021"
      strokeOpacity="0.44"
      strokeWidth="1.1"
      strokeLinecap="round"
    />
    {/* Fine curling tendril */}
    <path
      d="M52 50 C42 64, 28 74, 15 71 C9 69, 9 62, 15 62 C19 62, 20 66, 17 68"
      stroke="#5E5B40"
      strokeOpacity="0.42"
      strokeWidth="0.88"
      strokeLinecap="round"
    />
    {/* Veined botanical leaves */}
    <path
      d="M36 39 C22 44, 11 55, 8 68 C22 65, 34 55, 36 39 Z"
      stroke="#5E5B40"
      strokeOpacity="0.5"
      strokeWidth="0.95"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <path d="M36 39 C26 49, 17 58, 10 66" stroke="#4B3021" strokeOpacity="0.3" strokeWidth="0.65" />
    <path
      d="M68 57 C58 70, 58 83, 68 91 C79 84, 80 69, 68 57 Z"
      stroke="#5E5B40"
      strokeOpacity="0.48"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.09"
    />
    <path d="M68 57 C67 70, 67 80, 68 89" stroke="#4B3021" strokeOpacity="0.3" strokeWidth="0.65" />
    <path
      d="M94 65 C106 52, 123 47, 138 51 C128 63, 111 69, 94 65 Z"
      stroke="#5E5B40"
      strokeOpacity="0.48"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <path d="M94 65 C109 59, 123 55, 136 52" stroke="#4B3021" strokeOpacity="0.28" strokeWidth="0.65" />
    <path
      d="M126 69 C136 79, 150 85, 164 84 C155 74, 141 68, 126 69 Z"
      stroke="#5E5B40"
      strokeOpacity="0.44"
      strokeWidth="0.85"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <circle cx="176" cy="79" r="1.7" fill="#762F32" fillOpacity="0.4" />
    <circle cx="84" cy="54" r="1.4" fill="#762F32" fillOpacity="0.34" />
  </svg>
);

export const BotanicalVineMarginLeft: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 420"
    className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    fill="none"
  >
    {/* Climbing vine winding gently along the outer left paper margin */}
    <path
      d="M52 14 C36 56, 22 96, 34 146 C46 196, 24 248, 36 306 C44 344, 48 378, 42 408"
      stroke="#4B3021"
      strokeOpacity="0.4"
      strokeWidth="1.05"
      strokeLinecap="round"
    />
    {/* Upper leaf cluster */}
    <path
      d="M32 66 C16 58, 6 44, 7 29 C22 34, 32 48, 32 66 Z"
      stroke="#5E5B40"
      strokeOpacity="0.5"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <path d="M32 66 C23 53, 15 41, 9 31" stroke="#4B3021" strokeOpacity="0.28" strokeWidth="0.65" />
    <path
      d="M28 104 C13 108, 4 120, 6 135 C19 131, 29 119, 28 104 Z"
      stroke="#5E5B40"
      strokeOpacity="0.46"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    {/* Delicate spiral tendril */}
    <path
      d="M36 164 C22 162, 12 172, 15 182 C17 188, 24 187, 24 181 C24 177, 19 177, 19 180"
      stroke="#5E5B40"
      strokeOpacity="0.4"
      strokeWidth="0.85"
      strokeLinecap="round"
    />
    {/* Mid-vine leaf pair */}
    <path
      d="M34 226 C18 218, 9 204, 11 189 C25 195, 34 209, 34 226 Z"
      stroke="#5E5B40"
      strokeOpacity="0.5"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.09"
    />
    <path d="M34 226 C26 213, 18 202, 13 191" stroke="#4B3021" strokeOpacity="0.28" strokeWidth="0.65" />
    <path
      d="M31 268 C17 274, 8 286, 11 301 C24 296, 33 283, 31 268 Z"
      stroke="#5E5B40"
      strokeOpacity="0.45"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    {/* Lower leaf sprig */}
    <path
      d="M42 352 C27 346, 16 336, 14 322 C28 326, 39 338, 42 352 Z"
      stroke="#5E5B40"
      strokeOpacity="0.46"
      strokeWidth="0.88"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <circle cx="24" cy="86" r="1.5" fill="#762F32" fillOpacity="0.38" />
    <circle cx="24" cy="248" r="1.5" fill="#762F32" fillOpacity="0.36" />
    <circle cx="42" cy="409" r="1.6" fill="#5E5B40" fillOpacity="0.44" />
  </svg>
);

export const BotanicalVineMarginRight: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 64 380"
    className={`pointer-events-none select-none mix-blend-multiply ${className}`}
    fill="none"
  >
    {/* Ascending vine stem curving softly along the outer right whitespace */}
    <path
      d="M12 366 C28 326, 40 282, 28 232 C18 186, 38 134, 24 78 C18 50, 14 28, 22 10"
      stroke="#4B3021"
      strokeOpacity="0.4"
      strokeWidth="1.05"
      strokeLinecap="round"
    />
    {/* Lower leaf cluster */}
    <path
      d="M31 312 C47 304, 56 290, 54 275 C40 281, 31 295, 31 312 Z"
      stroke="#5E5B40"
      strokeOpacity="0.48"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <path d="M31 312 C39 299, 46 288, 52 277" stroke="#4B3021" strokeOpacity="0.28" strokeWidth="0.65" />
    {/* Mid curling tendril */}
    <path
      d="M27 224 C42 222, 52 212, 49 202 C47 196, 40 198, 41 203 C41 207, 46 207, 46 204"
      stroke="#5E5B40"
      strokeOpacity="0.4"
      strokeWidth="0.85"
      strokeLinecap="round"
    />
    {/* Mid-upper leaves */}
    <path
      d="M30 164 C46 158, 56 144, 55 129 C41 134, 31 148, 30 164 Z"
      stroke="#5E5B40"
      strokeOpacity="0.5"
      strokeWidth="0.9"
      fill="#5E5B40"
      fillOpacity="0.09"
    />
    <path d="M30 164 C39 151, 47 140, 53 131" stroke="#4B3021" strokeOpacity="0.28" strokeWidth="0.65" />
    <path
      d="M28 112 C43 108, 53 96, 52 82 C39 86, 29 98, 28 112 Z"
      stroke="#5E5B40"
      strokeOpacity="0.46"
      strokeWidth="0.88"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    {/* Delicate upper sprig */}
    <path
      d="M21 56 C34 48, 42 36, 42 22 C30 28, 22 41, 21 56 Z"
      stroke="#5E5B40"
      strokeOpacity="0.46"
      strokeWidth="0.85"
      fill="#5E5B40"
      fillOpacity="0.08"
    />
    <circle cx="38" cy="260" r="1.5" fill="#762F32" fillOpacity="0.38" />
    <circle cx="38" cy="126" r="1.4" fill="#762F32" fillOpacity="0.34" />
    <circle cx="22" cy="9" r="1.7" fill="#762F32" fillOpacity="0.4" />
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
