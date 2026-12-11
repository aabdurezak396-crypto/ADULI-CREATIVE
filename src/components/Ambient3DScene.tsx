import React from 'react';

export function Ambient3DScene() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden select-none z-0 [transform:translateZ(0)]"
    >
      {/* Pre-feathered Radial Amber Studio Lighting (no heavy CSS blur filter repaints on mobile scroll) */}
      <div
        className="absolute -top-36 left-1/2 -translate-x-1/2 w-full max-w-[780px] h-[440px] sm:h-[520px] rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(233,162,59,0.14) 0%, rgba(255,198,109,0.06) 35%, rgba(233,162,59,0.02) 58%, transparent 74%)',
        }}
      />
      <div
        className="hidden sm:block absolute -bottom-44 left-1/2 -translate-x-1/2 w-full max-w-[660px] h-[380px] rounded-full opacity-85"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(233,162,59,0.10) 0%, rgba(233,162,59,0.03) 45%, transparent 72%)',
        }}
      />

      {/* Tablet & Desktop Outer-Margin Floating 3D Spheres + Geometric Objects (768px+) */}
      <div className="hidden md:block relative mx-auto w-full max-w-[980px] h-full">
        {/* Top-Left Large Brushed Metallic Gold 3D Sphere */}
        <div
          className="sphere-float-1 absolute top-[12%] left-[4%] lg:left-[12%] w-12 h-12 lg:w-14 lg:h-14 rounded-full opacity-95"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, #FFF0CC 0%, #FFC66D 18%, #E9A23B 46%, #6B420D 82%, #1E1407 100%)',
            boxShadow:
              '0 18px 36px rgba(0, 0, 0, 0.72), 0 0 24px rgba(233, 162, 59, 0.22)',
          }}
        />

        {/* Upper-Right Faceted 3D Gold Geometric Ring & Micro Sphere */}
        <div className="flex items-center justify-center absolute top-[18%] right-[3%] lg:right-[11%] w-16 h-16 lg:w-20 lg:h-20 opacity-80">
          <svg
            viewBox="0 0 96 96"
            className="w-full h-full geo-orbit"
            fill="none"
          >
            <defs>
              <linearGradient id="goldGeoStroke" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFC66D" stopOpacity="0.85" />
                <stop offset="50%" stopColor="#E9A23B" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#5C390B" stopOpacity="0.25" />
              </linearGradient>
            </defs>
            <polygon
              points="48,6 86,28 86,68 48,90 10,68 10,28"
              stroke="url(#goldGeoStroke)"
              strokeWidth="1.2"
            />
            <polygon
              points="48,16 76,48 48,80 20,48"
              stroke="url(#goldGeoStroke)"
              strokeWidth="1"
            />
            <line x1="48" y1="6" x2="48" y2="90" stroke="url(#goldGeoStroke)" strokeWidth="0.7" />
            <line x1="10" y1="28" x2="86" y2="68" stroke="url(#goldGeoStroke)" strokeWidth="0.7" />
            <line x1="86" y1="28" x2="10" y2="68" stroke="url(#goldGeoStroke)" strokeWidth="0.7" />
          </svg>
          {/* Centered Mini Metallic Pearl inside the Geometric Frame */}
          <div
            className="absolute w-3.5 h-3.5 lg:w-4 lg:h-4 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 32% 30%, #FFF2D6 0%, #FFC66D 30%, #E9A23B 65%, #3B2406 100%)',
              boxShadow: '0 4px 12px rgba(0,0,0,0.7), 0 0 12px rgba(233,162,59,0.4)',
            }}
          />
        </div>

        {/* Lower-Left Subtle Geometric Diamond Facet */}
        <div className="sphere-float-2 absolute bottom-[18%] left-[5%] lg:left-[14%] w-11 h-11 lg:w-12 lg:h-12 opacity-70">
          <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
            <defs>
              <linearGradient id="goldFacet" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#FFC66D" stopOpacity="0.65" />
                <stop offset="50%" stopColor="#E9A23B" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#19181B" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <polygon
              points="32,4 58,32 32,60 6,32"
              fill="url(#goldFacet)"
              stroke="rgba(233,162,59,0.45)"
              strokeWidth="1.1"
            />
            <line x1="32" y1="4" x2="32" y2="60" stroke="rgba(255,198,109,0.35)" strokeWidth="0.9" />
            <line x1="6" y1="32" x2="58" y2="32" stroke="rgba(255,198,109,0.25)" strokeWidth="0.9" />
          </svg>
        </div>

        {/* Lower-Right Metallic Amber Sphere */}
        <div
          className="sphere-float-2 absolute bottom-[12%] right-[5%] lg:right-[14%] w-10 h-10 lg:w-11 lg:h-11 rounded-full opacity-90"
          style={{
            background:
              'radial-gradient(circle at 30% 28%, #FFECC2 0%, #FFC66D 22%, #E9A23B 50%, #5B380B 85%, #171006 100%)',
            boxShadow:
              '0 14px 28px rgba(0, 0, 0, 0.72), 0 0 18px rgba(233, 162, 59, 0.2)',
          }}
        />
      </div>
    </div>
  );
}

/**
 * Mobile & small-tablet (<768px) scaled 3D accents positioned inside the card's
 * generous top and bottom framing corners so every 3D object remains 100% visible,
 * balanced, and unclipped down to 320px viewports.
 */
export function MobileCard3DAccents() {
  return (
    <div aria-hidden="true" className="md:hidden pointer-events-none select-none">
      {/* Upper-Left Scaled Metallic Gold Sphere */}
      <div
        className="sphere-float-1 absolute top-4 left-4 min-[375px]:top-5 min-[375px]:left-5 w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 30% 28%, #FFF0CC 0%, #FFC66D 18%, #E9A23B 46%, #6B420D 82%, #1E1407 100%)',
          boxShadow:
            '0 10px 20px rgba(0, 0, 0, 0.72), 0 0 14px rgba(233, 162, 59, 0.22)',
        }}
      />

      {/* Upper-Right Scaled Faceted 3D Gold Geometric Ring & Micro Pearl */}
      <div className="flex items-center justify-center absolute top-3.5 right-3.5 min-[375px]:top-4 min-[375px]:right-4 w-10 h-10 min-[375px]:w-12 min-[375px]:h-12 opacity-80">
        <svg viewBox="0 0 96 96" className="w-full h-full geo-orbit" fill="none">
          <defs>
            <linearGradient id="goldGeoStrokeMob" x1="0" y1="0" x2="96" y2="96" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFC66D" stopOpacity="0.85" />
              <stop offset="50%" stopColor="#E9A23B" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#5C390B" stopOpacity="0.25" />
            </linearGradient>
          </defs>
          <polygon
            points="48,6 86,28 86,68 48,90 10,68 10,28"
            stroke="url(#goldGeoStrokeMob)"
            strokeWidth="1.4"
          />
          <polygon
            points="48,16 76,48 48,80 20,48"
            stroke="url(#goldGeoStrokeMob)"
            strokeWidth="1.1"
          />
          <line x1="48" y1="6" x2="48" y2="90" stroke="url(#goldGeoStrokeMob)" strokeWidth="0.8" />
          <line x1="10" y1="28" x2="86" y2="68" stroke="url(#goldGeoStrokeMob)" strokeWidth="0.8" />
          <line x1="86" y1="28" x2="10" y2="68" stroke="url(#goldGeoStrokeMob)" strokeWidth="0.8" />
        </svg>
        <div
          className="absolute w-2.5 h-2.5 rounded-full"
          style={{
            background:
              'radial-gradient(circle at 32% 30%, #FFF2D6 0%, #FFC66D 30%, #E9A23B 65%, #3B2406 100%)',
            boxShadow: '0 3px 8px rgba(0,0,0,0.7), 0 0 8px rgba(233,162,59,0.4)',
          }}
        />
      </div>

      {/* Lower-Left Scaled Geometric Diamond Facet */}
      <div className="sphere-float-2 absolute bottom-5 left-4 min-[375px]:left-5 w-7 h-7 min-[375px]:w-8 min-[375px]:h-8 opacity-75">
        <svg viewBox="0 0 64 64" className="w-full h-full" fill="none">
          <defs>
            <linearGradient id="goldFacetMob" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FFC66D" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#E9A23B" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#19181B" stopOpacity="0.1" />
            </linearGradient>
          </defs>
          <polygon
            points="32,4 58,32 32,60 6,32"
            fill="url(#goldFacetMob)"
            stroke="rgba(233,162,59,0.45)"
            strokeWidth="1.2"
          />
          <line x1="32" y1="4" x2="32" y2="60" stroke="rgba(255,198,109,0.35)" strokeWidth="0.9" />
          <line x1="6" y1="32" x2="58" y2="32" stroke="rgba(255,198,109,0.25)" strokeWidth="0.9" />
        </svg>
      </div>

      {/* Lower-Right Scaled Metallic Amber Sphere */}
      <div
        className="sphere-float-2 absolute bottom-5 right-4 min-[375px]:right-5 w-6 h-6 min-[375px]:w-7 min-[375px]:h-7 rounded-full opacity-90"
        style={{
          background:
            'radial-gradient(circle at 30% 28%, #FFECC2 0%, #FFC66D 22%, #E9A23B 50%, #5B380B 85%, #171006 100%)',
          boxShadow:
            '0 10px 20px rgba(0, 0, 0, 0.72), 0 0 14px rgba(233, 162, 59, 0.2)',
        }}
      />
    </div>
  );
}
