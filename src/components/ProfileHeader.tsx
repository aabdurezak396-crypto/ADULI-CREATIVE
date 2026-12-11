import React, { memo, useState } from 'react';
import { PROFILE_IDENTITY } from '../data/profile';
import { DecorativeVerifiedEmblem } from './Icons';

export const ProfileHeader = memo(function ProfileHeader() {
  const [logoSpinCount, setLogoSpinCount] = useState(0);
  const [avatarError, setAvatarError] = useState(false);
  const [logoError, setLogoError] = useState(false);

  const handleLogoTap = () => {
    setLogoSpinCount((c) => c + 1);
  };

  return (
    <header className="relative z-10 w-full max-w-full flex flex-col items-center text-center overflow-visible">
      {/* Centered 3D Animated Amber-Gold Logo at Top of Profile Section */}
      <div className="w-full flex justify-center mb-4 overflow-visible [perspective:520px] md:[perspective:700px]">
        <button
          type="button"
          onClick={handleLogoTap}
          aria-label="Animate Aduli Creative brand logo"
          className="group relative flex items-center justify-center w-[98px] h-[50px] min-[375px]:w-[108px] min-[375px]:h-[56px] sm:w-[120px] sm:h-[62px] bg-transparent cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A23B] rounded-xl transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:active:scale-95 shrink-0 origin-center"
        >
          <div
            className="w-full h-full flex items-center justify-center transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] luxury-logo-3d"
            style={{
              transform: `rotate(${logoSpinCount * 360}deg)`,
              transformStyle: 'preserve-3d',
            }}
          >
            <div className="w-full h-full flex items-center justify-center logo-float">
              {!logoError ? (
                <img
                  src={PROFILE_IDENTITY.logoSrc}
                  alt="Aduli Creative Logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain drop-shadow-[0_8px_14px_rgba(0,0,0,0.85)]"
                />
              ) : (
                <span className="text-xs font-display font-extrabold text-[#E9A23B] tracking-tight">
                  ADULI CREATIVE
                </span>
              )}
            </div>
          </div>
        </button>
      </div>

      {/* Centered Circular Profile Photo Directly Below the Logo */}
      <div
        className="relative w-28 h-28 min-[375px]:w-32 min-[375px]:h-32 sm:w-36 sm:h-36 rounded-full p-[3.5px] gold-avatar-ring transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] [@media(hover:hover)]:hover:scale-[1.03] shrink-0 mb-5 origin-center"
        style={{
          background:
            'linear-gradient(135deg, #FFC66D 0%, #E9A23B 38%, #7C4F10 68%, #FFC66D 100%)',
        }}
      >
        {/* Inner 3D Metallic Bevel */}
        <div
          className="w-full h-full rounded-full overflow-hidden bg-[#19181B] p-[2px]"
          style={{
            boxShadow: 'inset 0 2px 6px rgba(0, 0, 0, 0.85)',
          }}
        >
          <div className="w-full h-full rounded-full overflow-hidden bg-[#19181B]">
            {!avatarError ? (
              <img
                src={PROFILE_IDENTITY.avatarSrc}
                alt={`${PROFILE_IDENTITY.name} portrait`}
                referrerPolicy="no-referrer"
                onError={() => setAvatarError(true)}
                className="w-full h-full object-cover object-[36%_26%] scale-[1.28]"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-[#19181B] text-[#E9A23B] font-display font-bold text-3xl">
                K
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 3D Glassmorphic Badge: SOCIAL MEDIA MANAGER (without Share2 icon) */}
      <div
        className="inline-flex items-center justify-center max-w-full px-3 min-[375px]:px-3.5 py-1 rounded-full text-[10px] min-[375px]:text-[11px] font-semibold tracking-[0.15em] min-[375px]:tracking-[0.18em] uppercase text-[#FFC66D] bg-[#19181B] mb-3.5"
        style={{
          border: '1px solid rgba(233, 162, 59, 0.24)',
          boxShadow:
            '0 6px 16px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 198, 109, 0.16)',
        }}
      >
        <span>{PROFILE_IDENTITY.badge}</span>
      </div>

      {/* Brand Name + Dimensional Amber-Gold Decorative Emblem */}
      <div className="flex items-center justify-center gap-1.5 min-[375px]:gap-2 max-w-full">
        <h1 className="font-display text-[20px] min-[360px]:text-[22px] min-[400px]:text-2xl sm:text-[28px] font-extrabold tracking-[0.03em] sm:tracking-[0.04em] text-[#F5F1E8] leading-tight">
          {PROFILE_IDENTITY.brandName}
        </h1>
        <span
          className="inline-flex items-center justify-center shrink-0 transition-transform duration-200 [@media(hover:hover)]:hover:scale-110"
          title="Creative Identity Emblem"
        >
          <DecorativeVerifiedEmblem className="w-4 h-4 min-[360px]:w-5 min-[360px]:h-5 sm:w-6 sm:h-6 drop-shadow-[0_0_8px_rgba(233,162,59,0.45)]" />
        </span>
      </div>

      {/* Identity Kicker */}
      <p className="mt-2 max-w-full text-[10px] min-[375px]:text-[11px] font-semibold tracking-[0.2em] min-[375px]:tracking-[0.26em] uppercase text-[#E9A23B]">
        {PROFILE_IDENTITY.subtitle}
      </p>
    </header>
  );
});
