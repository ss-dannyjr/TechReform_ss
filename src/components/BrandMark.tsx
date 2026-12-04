import React from 'react';

interface EmblemProps {
  className?: string;
  darkBackground?: boolean;
}

/**
 * Official TechReform South Sudan emblem matching the provided logo:
 * 12-tooth Royal Blue gear (#174A8B) with subtle slate laptop & cursor inside on light surfaces,
 * switching cleanly to white on dark Royal Blue surfaces.
 */
export function BrandMonogram({
  className = 'w-10 h-10',
  darkBackground = false,
}: EmblemProps) {
  const gearColor = darkBackground ? '#FFFFFF' : '#174A8B';
  const laptopColor = darkBackground ? '#E2E8F0' : '#52525B';

  const teethAngles = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* 12 Trapezoidal/Square Gear Teeth */}
      {teethAngles.map((angle) => (
        <rect
          key={angle}
          x="43.5"
          y="4"
          width="13"
          height="12.5"
          rx="1.5"
          fill={gearColor}
          transform={`rotate(${angle} 50 50)`}
        />
      ))}

      {/* Gear Outer Ring */}
      <circle
        cx="50"
        cy="50"
        r="32"
        stroke={gearColor}
        strokeWidth="9.5"
      />

      {/* Inner Laptop Outer Screen */}
      <rect
        x="31"
        y="34"
        width="38"
        height="24.5"
        rx="2"
        stroke={laptopColor}
        strokeWidth="2.4"
      />
      {/* Inner Screen Bezel */}
      <rect
        x="34"
        y="37"
        width="32"
        height="18.5"
        rx="1"
        stroke={laptopColor}
        strokeWidth="1.2"
      />

      {/* Laptop Base */}
      <path
        d="M25 61.5H75V63.8L72.5 66H27.5L25 63.8V61.5Z"
        stroke={laptopColor}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* Cursor Arrow inside Laptop Screen */}
      <path
        d="M46 40.5L56.5 47.2L51.8 48.5L54.2 53.5L51.5 54.8L49.1 49.7L45.8 52.8V40.5Z"
        stroke={laptopColor}
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/**
 * Single-line Navbar lockup matching the attached official logo colours:
 * Gear-Laptop emblem + TECH (Royal Blue) REFORM (Vibrant Orange)
 */
export function BrandWordmark({ darkBackground = false }: { darkBackground?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0">
      <BrandMonogram className="w-9 h-9 shrink-0" darkBackground={darkBackground} />
      <span className="font-display font-bold text-lg tracking-tight leading-none">
        <span className={darkBackground ? 'text-white' : 'text-[#174A8B]'}>TECH</span>
        <span className="text-[#F28C28]">REFORM</span>
      </span>
    </span>
  );
}

/**
 * Full official horizontal lockup matching the attached logo PNG:
 * Gear-Laptop emblem + TECH (Royal Blue) REFORM (Vibrant Orange) + SOUTH SUDAN + Inclusive digital transformation
 */
export function BrandFullLockup({
  darkBackground = false,
  showTagline = true,
}: {
  darkBackground?: boolean;
  showTagline?: boolean;
}) {
  return (
    <div className="inline-flex items-center gap-3.5">
      <BrandMonogram className="w-12 h-12 shrink-0" darkBackground={darkBackground} />
      <div className="leading-tight">
        <div className="font-display font-bold text-xl tracking-tight">
          <span className={darkBackground ? 'text-white' : 'text-[#174A8B]'}>TECH</span>
          <span className="text-[#F28C28]">REFORM</span>
        </div>
        <div
          className={`mt-0.5 text-[10px] font-display font-medium tracking-[0.3em] uppercase ${
            darkBackground ? 'text-blue-100' : 'text-[#174A8B]'
          }`}
        >
          South Sudan
        </div>
        {showTagline && (
          <div
            className={`mt-0.5 text-[11px] font-medium ${
              darkBackground ? 'text-blue-100/90' : 'text-[#154684]'
            }`}
          >
            Inclusive digital transformation
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * Parallel terminal-node circuit trace motif from Page 1 of the Organisational Profile
 */
export function CircuitPattern({
  className = '',
  strokeColor = '#FFFFFF',
}: {
  className?: string;
  strokeColor?: string;
  accentColor?: string;
}) {
  const rows = [24, 48, 72, 96, 120];
  return (
    <svg
      viewBox="0 0 420 144"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {rows.map((y) => (
        <g key={y} opacity="0.38">
          <line
            x1="16"
            y1={y}
            x2="404"
            y2={y}
            stroke={strokeColor}
            strokeWidth="1.4"
          />
          <circle cx="12" cy={y} r="4.5" stroke={strokeColor} strokeWidth="1.4" />
          <circle cx="408" cy={y} r="4.5" stroke={strokeColor} strokeWidth="1.4" />
        </g>
      ))}
    </svg>
  );
}

export function SouthSudanOutline({ className = 'w-12 h-10' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Map outline of South Sudan"
    >
      <path
        d="M36 16L48 13L59 8L74 11L82 22L94 25L91 37L102 47L112 58L108 69L94 74L84 85L68 82L54 88L41 80L27 72L15 62L10 49L18 37L24 25L36 16Z"
        stroke="#F28C28"
        strokeWidth="2.4"
        strokeLinejoin="round"
        fill="#F28C28"
        fillOpacity="0.1"
      />
      {/* Juba marker dot */}
      <circle cx="67" cy="69" r="3.5" fill="#F28C28" />
    </svg>
  );
}
