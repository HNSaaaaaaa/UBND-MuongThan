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
    <div className="fixed inset-0 -z-10 overflow-hidden select-none pointer-events-none">
      {/* Base atmospheric blue canvas matching the portal sky and desk horizon */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #094193 0%, #125BB8 26%, #2478D1 52%, #489EE2 72%, #9AB8D8 86%, #08459B 100%)',
        }}
      />

      {/* Soft sky radial highlight behind the central interactive column */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 42% at 50% 42%, rgba(92, 175, 245, 0.36) 0%, rgba(20, 95, 190, 0.1) 62%, transparent 100%)',
        }}
      />

      {/* Desktop Left Visual Layer: Youth Union members + official top-left Đoàn emblem & slogan */}
      <div
        className="hidden lg:block absolute inset-y-0 left-0"
        style={{
          width: 'min(66.8vh, 42vw)',
          backgroundImage: "url('/assets/aistudio/image_75fe3a75.png')",
          backgroundSize: 'auto 100%',
          backgroundPosition: 'left center',
          backgroundRepeat: 'no-repeat',
          WebkitMaskImage: 'linear-gradient(to right, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
          maskImage: 'linear-gradient(to right, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Desktop Right Visual Layer: Digital transformation icons, browser wireframe, skyline & wave */}
      <div
        className="hidden lg:block absolute inset-y-0 right-0"
        style={{
          width: 'min(68vh, 42vw)',
          backgroundImage: "url('/assets/aistudio/image_75fe3a75.png')",
          backgroundSize: 'auto 100%',
          backgroundPosition: 'right center',
          backgroundRepeat: 'no-repeat',
          WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
          maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 78%, rgba(0,0,0,0) 100%)',
        }}
      />

      {/* Subtle desk & sweeping bottom wave bridging center across all screen sizes */}
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="absolute bottom-0 inset-x-0 w-full h-[18vh] min-h-[110px]"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="waveBlueMain" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4683BD" stopOpacity="0.25" />
            <stop offset="48%" stopColor="#1A65BD" stopOpacity="0.72" />
            <stop offset="100%" stopColor="#07449D" stopOpacity="0.96" />
          </linearGradient>
          <linearGradient id="waveBlueDeep" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#1B5DAA" stopOpacity="0" />
            <stop offset="52%" stopColor="#0C479F" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#053886" stopOpacity="0.98" />
          </linearGradient>
        </defs>
        <path
          d="M0 190 Q460 155 860 95 T1440 15 L1440 220 L0 220 Z"
          fill="url(#waveBlueMain)"
        />
        <path
          d="M420 220 Q820 145 1440 38 L1440 220 Z"
          fill="url(#waveBlueDeep)"
        />
      </svg>

      {/* Mobile & Tablet Top-Left Branding Lockup (hidden on lg+ where image strip shows exact lockup) */}
      <div className="lg:hidden absolute top-4 left-4 right-4 flex items-center gap-3">
        <DoanEmblemSvg className="w-11 h-11 shrink-0 drop-shadow-md" />
        <div className="min-w-0">
          <p className="text-[13px] sm:text-sm font-extrabold tracking-wide text-[#DCE9F9] uppercase leading-tight truncate">
            ĐOÀN TNCS HỒ CHÍ MINH
          </p>
          <div className="h-[1px] bg-white/40 my-1 w-full max-w-[230px]" />
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-wider text-[#C6DBF5] uppercase leading-tight truncate">
            TIÊN PHONG - SÁNG TẠO - PHÁT TRIỂN
          </p>
        </div>
      </div>
    </div>
  );
};
