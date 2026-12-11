import React, { memo, useEffect, useRef, useState } from 'react';
import { Phone, UserPlus, Check } from 'lucide-react';
import { PROFILE_IDENTITY } from '../data/profile';
import {
  formatPhoneHref,
  getKhalidVCard,
  sanitizeVCardFilename,
} from '../utils/vcard';

export const ContactActions = memo(function ContactActions() {
  const [savedNotice, setSavedNotice] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const activeTimerRef = useRef<number | null>(null);
  const savedTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (activeTimerRef.current !== null) window.clearTimeout(activeTimerRef.current);
      if (savedTimerRef.current !== null) window.clearTimeout(savedTimerRef.current);
    };
  }, []);

  const pulseButton = (key: string) => {
    if (activeTimerRef.current !== null) {
      window.clearTimeout(activeTimerRef.current);
    }
    setActiveKey(key);
    activeTimerRef.current = window.setTimeout(() => {
      activeTimerRef.current = null;
      setActiveKey(null);
    }, 320);
  };

  const handleSaveContact = () => {
    pulseButton('save');
    const vcardContent = getKhalidVCard();
    const blob = new Blob([vcardContent], { type: 'text/vcard;charset=utf-8' });
    const url = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = url;
    link.download = sanitizeVCardFilename(PROFILE_IDENTITY.brandName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);

    if (savedTimerRef.current !== null) {
      window.clearTimeout(savedTimerRef.current);
    }
    setSavedNotice(true);
    savedTimerRef.current = window.setTimeout(() => {
      savedTimerRef.current = null;
      setSavedNotice(false);
    }, 2200);
  };

  const baseActionClass =
    'luxury-3d-btn group relative flex items-center justify-center gap-1.5 min-[375px]:gap-2 min-h-[46px] min-[375px]:min-h-[48px] w-full max-w-full px-2.5 min-[375px]:px-4 py-2.5 rounded-xl bg-[#19181B] text-[#F5F1E8] text-[12px] min-[375px]:text-[13px] font-semibold tracking-wide focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A23B] whitespace-nowrap cursor-pointer';

  return (
    <section aria-label="Contact Actions" className="relative z-10 w-full max-w-full">
      <div className="grid grid-cols-[0.82fr_1.18fr] min-[375px]:grid-cols-2 gap-2.5 min-[375px]:gap-3">
        {/* Call */}
        <a
          href={formatPhoneHref(PROFILE_IDENTITY.phone)}
          onClick={() => pulseButton('call')}
          aria-label={`Call Khalid at ${PROFILE_IDENTITY.phone}`}
          className={baseActionClass}
          style={{
            border:
              activeKey === 'call'
                ? '1px solid rgba(255, 198, 109, 0.72)'
                : '1px solid rgba(233, 162, 59, 0.22)',
            boxShadow:
              activeKey === 'call'
                ? '0 0 20px rgba(233, 162, 59, 0.32), inset 0 1px 0 rgba(255, 198, 109, 0.24)'
                : '0 8px 20px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 198, 109, 0.12)',
          }}
        >
          <Phone
            className="w-4 h-4 text-[#E9A23B] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-[#FFC66D]"
            aria-hidden="true"
          />
          <span>Call</span>
        </a>

        {/* Save Contact */}
        <button
          type="button"
          onClick={handleSaveContact}
          aria-label="Save Contact card (.vcf)"
          className={baseActionClass}
          style={{
            border:
              activeKey === 'save' || savedNotice
                ? '1px solid rgba(255, 198, 109, 0.78)'
                : '1px solid rgba(233, 162, 59, 0.28)',
            boxShadow:
              activeKey === 'save' || savedNotice
                ? '0 0 20px rgba(233, 162, 59, 0.34), inset 0 1px 0 rgba(255, 198, 109, 0.28)'
                : '0 8px 20px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 198, 109, 0.14)',
          }}
        >
          {savedNotice ? (
            <Check className="w-4 h-4 text-[#FFC66D]" aria-hidden="true" />
          ) : (
            <UserPlus
              className="w-4 h-4 text-[#E9A23B] transition-colors duration-200 [@media(hover:hover)]:group-hover:text-[#FFC66D]"
              aria-hidden="true"
            />
          )}
          <span className="truncate">{savedNotice ? 'Saved' : 'Save Contact'}</span>
        </button>
      </div>
    </section>
  );
});
