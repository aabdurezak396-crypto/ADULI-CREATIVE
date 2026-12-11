import React, { memo, useState } from 'react';
import { PROFILE_IDENTITY } from '../data/profile';

export const Footer = memo(function Footer() {
  const [logoError, setLogoError] = useState(false);

  return (
    <footer className="relative z-10 w-full max-w-full pt-4 pb-2 flex flex-col items-center text-center">
      <p className="max-w-full text-[9.5px] min-[375px]:text-[11px] font-medium tracking-[0.17em] min-[375px]:tracking-[0.24em] uppercase text-[#A7A2A0]">
        {PROFILE_IDENTITY.footerTagline}
      </p>

      <div className="mt-3 flex items-center justify-center">
        {!logoError ? (
          <img
            src={PROFILE_IDENTITY.logoSrc}
            alt={PROFILE_IDENTITY.brandName}
            referrerPolicy="no-referrer"
            onError={() => setLogoError(true)}
            className="h-9 min-[375px]:h-10 sm:h-11 w-auto object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.85)]"
          />
        ) : (
          <p className="font-display text-sm font-bold tracking-[0.24em] uppercase text-[#F5F1E8]">
            {PROFILE_IDENTITY.brandName}
          </p>
        )}
      </div>

      {/* Thin Elegant Amber-Gold Animated Horizontal Line */}
      <div
        aria-hidden="true"
        className="relative mt-3 w-28 h-[2px] rounded-full overflow-hidden bg-[#E9A23B]/25 [transform:translateZ(0)]"
        style={{
          boxShadow: '0 0 12px rgba(233, 162, 59, 0.4)',
        }}
      >
        <div
          className="absolute inset-0 w-full h-full gold-line-shimmer"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, #FFC66D 50%, transparent 100%)',
          }}
        />
      </div>
    </footer>
  );
});
