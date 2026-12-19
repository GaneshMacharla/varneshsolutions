import React from 'react';

interface LogoProps {
  size?: number;
  showWordmark?: boolean;
  theme?: 'light' | 'dark';
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({
  size = 40,
  showWordmark = true,
  theme = 'light',
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 drop-shadow-sm"
        aria-label="Varnesh Solutions Logo"
      >
        <defs>
          <linearGradient id="vs-grad-left" x1="8" y1="10" x2="34" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
          <linearGradient id="vs-grad-right" x1="56" y1="10" x2="30" y2="54" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#818CF8" />
            <stop offset="100%" stopColor="#4F46E5" />
          </linearGradient>
          <linearGradient id="vs-grad-core" x1="24" y1="20" x2="40" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#67E8F9" />
            <stop offset="100%" stopColor="#38BDF8" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill="#0B1120" />
        <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="rgba(148,163,184,0.22)" strokeWidth="1.5" />
        <path d="M13 15H23.5L32 36.5L26.8 49L13 15Z" fill="url(#vs-grad-left)" />
        <path d="M51 15H40.5L28 46L32 52L51 15Z" fill="url(#vs-grad-right)" />
        <path d="M32 22L36.5 29.5L32 37L27.5 29.5L32 22Z" fill="url(#vs-grad-core)" />
      </svg>

      {showWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-lg font-extrabold tracking-tight ${
              theme === 'dark' ? 'text-white' : 'text-slate-900'
            }`}
          >
            VARNESH
          </span>
          <span
            className={`mt-1 text-[10px] font-bold tracking-[0.26em] ${
              theme === 'dark' ? 'text-cyan-400' : 'text-blue-600'
            }`}
          >
            SOLUTIONS
          </span>
        </div>
      )}
    </div>
  );
};
