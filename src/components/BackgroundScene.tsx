import React from 'react';

export const DoanEmblemSvg: React.FC<{ className?: string }> = ({ className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="flagRed" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E1251B" />
        <stop offset="100%" stopColor="#B8130B" />
      </linearGradient>
      <linearGradient id="shieldGreen" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#2A7A42" />
        <stop offset="100%" stopColor="#1B562D" />
      </linearGradient>
    </defs>
    {/* Outer circular white ring */}
    <circle cx="50" cy="54" r="38" fill="#ffffff" stroke="#163F26" strokeWidth="2.5" />
    <circle cx="50" cy="54" r="32" fill="url(#shieldGreen)" />
    {/* Waving Red Flag */}
    <path
      d="M20 14 C35 22, 56 12, 78 22 L72 52 C52 44, 34 52, 22 44 Z"
      fill="url(#flagRed)"
      stroke="#ffffff"
      strokeWidth="1.8"
    />
    {/* Yellow Star */}
    <polygon
      points="49,22 52,30 60,30 53.5,34.8 56,42.5 49,37.8 42,42.5 44.5,34.8 38,30 46,30"
      fill="#FFD82B"
    />
    {/* Stylized white fist holding flagpole */}
    <path
      d="M42 54 C46 50, 56 50, 62 56 C66 60, 63 68, 56 70 L39 70 C34 68, 34 58, 42 54 Z"
      fill="#F4F6F9"
      stroke="#163F26"
      strokeWidth="1.6"
    />
    {/* Bottom ribbon band */}
    <path
      d="M17 66 Q50 86 83 66"
      fill="none"
      stroke="#B8130B"
      strokeWidth="5"
      strokeLinecap="round"
    />
  </svg>
);

export const BackgroundScene: React.FC = () => {
  return (
    <div className="fixed inset-0 -z-10 overflow-hidden select-none pointer-events-none bg-white">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-80"
        style={{ backgroundImage: "url('/assets/muong-than-background.jpg')" }}
      />

      <div className="lg:hidden absolute top-4 left-4 right-4 flex items-center gap-3">
        <DoanEmblemSvg className="w-11 h-11 shrink-0 drop-shadow-md" />
        <div className="min-w-0">
          <p className="text-[13px] sm:text-sm font-extrabold tracking-wide text-[#124A30] uppercase leading-tight truncate">
            ĐOÀN TNCS HỒ CHÍ MINH
          </p>
          <div className="h-[1px] bg-[#124A30]/30 my-1 w-full max-w-[230px]" />
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#124A30] uppercase leading-tight truncate">
            TIÊN PHONG - SÁNG TẠO - PHÁT TRIỂN
          </p>
        </div>
      </div>
    </div>
  );
};
