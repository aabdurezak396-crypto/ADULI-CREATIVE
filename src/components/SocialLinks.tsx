import React, { memo, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { SOCIAL_LINKS } from '../data/profile';
import { SocialPlatformIcon } from './Icons';

export const SocialLinks = memo(function SocialLinks() {
  const [clickedId, setClickedId] = useState<string | null>(null);
  const [expandedGroupId, setExpandedGroupId] = useState<string | null>(null);
  const tapTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const handleTap = (id: string) => {
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    setClickedId(id);
    tapTimerRef.current = window.setTimeout(() => {
      tapTimerRef.current = null;
      setClickedId(null);
    }, 360);
  };

  const toggleGroup = (id: string) => {
    handleTap(id);
    setExpandedGroupId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      aria-label="Social Media Profiles"
      className="relative z-10 w-full max-w-full space-y-2.5 [overflow-anchor:none]"
    >
      {SOCIAL_LINKS.map((item) => {
        const isClicked = clickedId === item.id;

        if (item.subAccounts && item.subAccounts.length > 0) {
          const isOpen = expandedGroupId === item.id;
          return (
            <div key={item.id} className="w-full max-w-full">
              <button
                type="button"
                onClick={() => toggleGroup(item.id)}
                aria-expanded={isOpen}
                aria-controls="tiktok-accounts-panel"
                aria-label={item.ariaLabel}
                className="luxury-3d-btn luxury-3d-btn-social group relative flex items-center justify-between w-full max-w-full min-h-[54px] min-[375px]:min-h-[56px] px-3.5 min-[375px]:px-4 py-3 rounded-2xl bg-[#19181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A23B] cursor-pointer"
                style={{
                  border:
                    isClicked || isOpen
                      ? '1px solid rgba(255, 198, 109, 0.65)'
                      : '1px solid rgba(233, 162, 59, 0.20)',
                  boxShadow:
                    isClicked || isOpen
                      ? '0 0 22px rgba(233, 162, 59, 0.26), inset 0 1px 0 rgba(255, 198, 109, 0.24)'
                      : '0 8px 20px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 198, 109, 0.10)',
                }}
              >
                <div className="flex items-center gap-3 min-[375px]:gap-3.5 min-w-0">
                  <div
                    className="w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-xl flex items-center justify-center shrink-0 text-[#E9A23B] bg-[#101014] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:text-[#FFC66D]"
                    style={{
                      border: '1px solid rgba(233, 162, 59, 0.28)',
                      boxShadow:
                        '0 4px 12px rgba(0, 0, 0, 0.5), 0 0 14px rgba(233, 162, 59, 0.18), inset 0 1px 0 rgba(255, 198, 109, 0.18)',
                    }}
                  >
                    <SocialPlatformIcon platform={item.icon} className="w-[18px] h-[18px] min-[375px]:w-5 min-[375px]:h-5" />
                  </div>

                  <span className="text-[13.5px] min-[375px]:text-[14px] font-semibold text-[#F5F1E8] tracking-wide leading-tight truncate">
                    {item.platform}
                  </span>
                </div>

                <div className="flex items-center justify-center w-8 h-8 rounded-lg text-[#E9A23B] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-[#FFC66D] shrink-0">
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {/* Smooth auto-height TikTok accounts dropdown without margin/reflow jitter */}
              <div
                id="tiktok-accounts-panel"
                aria-hidden={!isOpen}
                className={`tiktok-accordion grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                  isOpen
                    ? 'grid-rows-[1fr] opacity-100'
                    : 'grid-rows-[0fr] opacity-0 pointer-events-none'
                }`}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="pt-2.5 pb-0.5 space-y-2">
                    {item.subAccounts.map((sub) => {
                      const isSubClicked = clickedId === sub.id;
                      return (
                        <a
                          key={sub.id}
                          href={sub.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={isOpen ? 0 : -1}
                          onClick={() => handleTap(sub.id)}
                          aria-label={sub.ariaLabel}
                          className="luxury-3d-btn luxury-3d-btn-social group relative flex items-center justify-between w-full max-w-full min-h-[50px] px-3.5 min-[375px]:px-4 py-2.5 rounded-xl bg-[#19181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A23B]"
                          style={{
                            border: isSubClicked
                              ? '1px solid rgba(255, 198, 109, 0.78)'
                              : '1px solid rgba(233, 162, 59, 0.24)',
                            boxShadow: isSubClicked
                              ? '0 0 18px rgba(233, 162, 59, 0.32), inset 0 1px 0 rgba(255, 198, 109, 0.24)'
                              : '0 6px 14px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 198, 109, 0.12)',
                          }}
                        >
                          <span className="flex items-center gap-3 min-w-0">
                            <span
                              className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0 text-[#E9A23B] bg-[#101014] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-[#FFC66D]"
                              style={{
                                border: '1px solid rgba(233, 162, 59, 0.26)',
                                boxShadow: 'inset 0 1px 0 rgba(255, 198, 109, 0.14)',
                              }}
                            >
                              <SocialPlatformIcon
                                platform={item.icon}
                                className="w-4 h-4 shrink-0"
                              />
                            </span>
                            <span className="text-[13.5px] font-semibold text-[#F5F1E8] tracking-wide leading-tight whitespace-nowrap">
                              {sub.label}
                            </span>
                          </span>
                          <ArrowUpRight
                            className="w-4 h-4 text-[#A7A2A0] shrink-0 transition-transform duration-200 [@media(hover:hover)]:group-hover:text-[#FFC66D] [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5"
                            aria-hidden="true"
                          />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          );
        }

        return (
          <a
            key={item.id}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => handleTap(item.id)}
            aria-label={item.ariaLabel}
            className="luxury-3d-btn luxury-3d-btn-social group relative flex items-center justify-between w-full max-w-full min-h-[54px] min-[375px]:min-h-[56px] px-3.5 min-[375px]:px-4 py-3 rounded-2xl bg-[#19181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A23B]"
            style={{
              border: isClicked
                ? '1px solid rgba(255, 198, 109, 0.78)'
                : '1px solid rgba(233, 162, 59, 0.20)',
              boxShadow: isClicked
                ? '0 0 24px rgba(233, 162, 59, 0.34), inset 0 1px 0 rgba(255, 198, 109, 0.28)'
                : '0 8px 20px rgba(0, 0, 0, 0.38), inset 0 1px 0 rgba(255, 198, 109, 0.10)',
            }}
          >
            {/* Left: Dimensional Amber/Gold Icon + Platform Name */}
            <div className="flex items-center gap-3 min-[375px]:gap-3.5 min-w-0">
              <div
                className="w-9 h-9 min-[375px]:w-10 min-[375px]:h-10 rounded-xl flex items-center justify-center shrink-0 text-[#E9A23B] bg-[#101014] transition-transform duration-200 [@media(hover:hover)]:group-hover:scale-105 [@media(hover:hover)]:group-hover:text-[#FFC66D]"
                style={{
                  border: '1px solid rgba(233, 162, 59, 0.28)',
                  boxShadow:
                    '0 4px 12px rgba(0, 0, 0, 0.5), 0 0 14px rgba(233, 162, 59, 0.18), inset 0 1px 0 rgba(255, 198, 109, 0.18)',
                }}
              >
                <SocialPlatformIcon platform={item.icon} className="w-[18px] h-[18px] min-[375px]:w-5 min-[375px]:h-5" />
              </div>

              <span className="text-[13.5px] min-[375px]:text-[14px] font-semibold text-[#F5F1E8] tracking-wide leading-tight truncate">
                {item.platform}
              </span>
            </div>

            {/* Right: External Link Arrow */}
            <div className="flex items-center justify-center w-8 h-8 rounded-lg text-[#A7A2A0] transition-transform duration-200 [@media(hover:hover)]:group-hover:text-[#FFC66D] [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5 shrink-0">
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </div>
          </a>
        );
      })}
    </section>
  );
});
