/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef } from 'react';
import { ProfileHeader } from './components/ProfileHeader';
import { ContactActions } from './components/ContactActions';
import { SocialLinks } from './components/SocialLinks';
import { Footer } from './components/Footer';
import { Ambient3DScene, MobileCard3DAccents } from './components/Ambient3DScene';
import { PaymentAccordion } from './components/PaymentAccordion';

export default function App() {
  const mainRef = useRef<HTMLElement | null>(null);
  const enableTiltRef = useRef(false);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const mediaPointer = window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 769px)');
    const mediaMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      const enabled = mediaPointer.matches && !mediaMotion.matches;
      enableTiltRef.current = enabled;
      if (!enabled && mainRef.current) {
        mainRef.current.style.setProperty('--card-rx', '0deg');
        mainRef.current.style.setProperty('--card-ry', '0deg');
      }
    };

    sync();
    mediaPointer.addEventListener('change', sync);
    mediaMotion.addEventListener('change', sync);
    return () => {
      mediaPointer.removeEventListener('change', sync);
      mediaMotion.removeEventListener('change', sync);
      if (rafRef.current !== null) {
        window.cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!enableTiltRef.current || e.pointerType !== 'mouse') return;
    const target = mainRef.current;
    if (!target) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    const rx = (-ny * 3.2).toFixed(2);
    const ry = (nx * 3.2).toFixed(2);

    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = window.requestAnimationFrame(() => {
      rafRef.current = null;
      target.style.setProperty('--card-rx', `${rx}deg`);
      target.style.setProperty('--card-ry', `${ry}deg`);
    });
  };

  const handlePointerLeave = () => {
    if (!enableTiltRef.current) return;
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    if (mainRef.current) {
      mainRef.current.style.setProperty('--card-rx', '0deg');
      mainRef.current.style.setProperty('--card-ry', '0deg');
    }
  };

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-svh w-full max-w-full bg-[#101014] text-[#F5F1E8] flex flex-col items-center justify-start pl-[max(0.75rem,env(safe-area-inset-left))] pr-[max(0.75rem,env(safe-area-inset-right))] pt-[max(1.5rem,env(safe-area-inset-top))] pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:px-4 sm:py-10 md:py-12"
    >
      <Ambient3DScene />

      {/* Centered 3D Glassmorphic Digital Business Card Surface */}
      <main
        ref={mainRef}
        className="app-card-surface relative z-10 w-full max-w-[440px] rounded-[24px] sm:rounded-[28px] bg-[#121216]/95 md:bg-[#101014]/88 md:backdrop-blur-lg px-4 py-6 min-[375px]:px-5 min-[375px]:py-7 sm:px-7 sm:py-9 flex flex-col items-center gap-5 sm:gap-6 overflow-visible origin-center"
        style={{
          border: '1px solid rgba(233, 162, 59, 0.20)',
          boxShadow:
            '0 32px 90px rgba(0, 0, 0, 0.8), 0 0 48px rgba(233, 162, 59, 0.08), inset 0 1px 0 rgba(255, 198, 109, 0.18)',
        }}
      >
        <MobileCard3DAccents />

        <ProfileHeader />

        <div
          aria-hidden="true"
          className="w-full h-px"
          style={{
            background:
              'linear-gradient(90deg, transparent 0%, rgba(233, 162, 59, 0.28) 50%, transparent 100%)',
          }}
        />

        <ContactActions />

        <SocialLinks />

        <PaymentAccordion />

        <Footer />
      </main>
    </div>
  );
}
