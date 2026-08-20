import React from 'react';

interface AbsLogoProps {
  className?: string;
  variant?: 'light' | 'dark' | 'white';
  size?: 'sm' | 'md' | 'lg';
  showTagline?: boolean;
}

export const AbsLogo: React.FC<AbsLogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  showTagline = true,
}) => {
  // Height configurations
  const heightClass = {
    sm: 'h-9',
    md: 'h-11',
    lg: 'h-14',
  }[size];

  const textColorClass = variant === 'dark' || variant === 'white' ? 'text-white' : 'text-[#0A1F44]';
  const taglineColorClass = variant === 'dark' || variant === 'white' ? 'text-blue-200' : 'text-[#0D2B5C]';
  const dividerColorClass = variant === 'dark' || variant === 'white' ? 'bg-blue-400/50' : 'bg-[#1E5EFF]';

  return (
    <div className={`flex items-center gap-3 select-none ${className}`}>
      {/* 3D Sphere SVG Icon */}
      <svg
        viewBox="0 0 100 100"
        className={`${heightClass} aspect-square shrink-0 drop-shadow-sm`}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Main sphere gradient */}
          <radialGradient id="sphereGrad" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stopColor="#38B6FF" />
            <stop offset="35%" stopColor="#0066FF" />
            <stop offset="75%" stopColor="#0A369D" />
            <stop offset="100%" stopColor="#061E5C" />
          </radialGradient>

          {/* Lower crescent rim gradient */}
          <linearGradient id="rimGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#0052FF" />
            <stop offset="100%" stopColor="#031640" />
          </linearGradient>

          {/* Gloss highlight */}
          <linearGradient id="glossGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>

          {/* Arrow gradient */}
          <linearGradient id="arrowGrad" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#E2F1FF" />
            <stop offset="100%" stopColor="#FFFFFF" />
          </linearGradient>
        </defs>

        {/* Outer Orbit Rings / Shells */}
        <path
          d="M 12 72 C 12 85 30 94 50 94 C 70 94 88 85 88 72 C 88 64 78 57 65 53 C 74 57 80 63 80 70 C 80 79 66 87 50 87 C 34 87 20 79 20 70 C 20 63 26 57 35 53 C 22 57 12 64 12 72 Z"
          fill="url(#rimGrad)"
        />

        {/* Secondary Lower Swirl */}
        <path
          d="M 16 68 C 16 78 31 86 50 86 C 69 86 84 78 84 68 C 84 61 74 55 62 52 C 71 55 77 60 77 66 C 77 74 65 80 50 80 C 35 80 23 74 23 66 C 23 60 29 55 38 52 C 26 55 16 61 16 68 Z"
          fill="#0091FF"
          fillOpacity="0.7"
        />

        {/* Main Central Sphere */}
        <circle cx="50" cy="46" r="38" fill="url(#sphereGrad)" />

        {/* Top-Left Gloss Highlight */}
        <ellipse cx="38" cy="24" rx="20" ry="11" fill="url(#glossGrad)" transform="rotate(-25 38 24)" />

        {/* Dynamic Curved White Arrow 1 (Main Forward Sweep) */}
        <path
          d="M 14 74 C 18 56 36 32 64 20 L 59 14 L 84 16 L 80 41 L 74 34 C 48 44 32 62 26 78 Z"
          fill="url(#arrowGrad)"
          stroke="#0052FF"
          strokeWidth="0.8"
        />

        {/* Dynamic Curved White Arrow 2 (Inner Parallel Sweep) */}
        <path
          d="M 18 84 C 23 70 38 48 60 38 L 56 33 L 74 35 L 71 52 L 67 47 C 48 55 34 71 28 87 Z"
          fill="url(#arrowGrad)"
          stroke="#0052FF"
          strokeWidth="0.6"
        />
      </svg>

      {/* Vertical Divider */}
      <div className={`w-[2.5px] ${heightClass} ${dividerColorClass} rounded-full transition-colors`} />

      {/* Typography Wordmark & Tagline */}
      <div className="flex flex-col justify-center leading-none">
        <span
          className={`font-extrabold tracking-tight ${
            size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-3xl' : 'text-2xl'
          } ${
            variant === 'white'
              ? 'text-white'
              : 'bg-gradient-to-r from-[#0052FF] via-[#1E5EFF] to-[#0A2E8C] bg-clip-text text-transparent'
          }`}
          style={{ letterSpacing: '-0.03em' }}
        >
          ABS
        </span>
        {showTagline && (
          <span
            className={`font-semibold tracking-tight ${
              size === 'sm' ? 'text-[9.5px]' : size === 'lg' ? 'text-xs' : 'text-[11px]'
            } ${taglineColorClass} uppercase`}
            style={{ letterSpacing: '0.02em', marginTop: '2px' }}
          >
            All Brokerage Solutions
          </span>
        )}
      </div>
    </div>
  );
};
