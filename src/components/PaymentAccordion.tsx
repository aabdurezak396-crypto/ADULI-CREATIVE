import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Copy, Wallet } from 'lucide-react';
import {
  MODAL_PAYMENT_ACCOUNTS,
  ModalPaymentAccount,
  PAYMENT_MODAL_COPY,
} from '../data/payments';
import { copyToClipboard } from '../utils/payment';

export const PaymentAccordion = memo(function PaymentAccordion() {
  const [isOpen, setIsOpen] = useState(false);
  const [isButtonClicked, setIsButtonClicked] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const tapTimerRef = useRef<number | null>(null);
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) window.clearTimeout(tapTimerRef.current);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleToggle = () => {
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    setIsButtonClicked(true);
    tapTimerRef.current = window.setTimeout(() => {
      tapTimerRef.current = null;
      setIsButtonClicked(false);
    }, 360);

    setIsOpen((prev) => !prev);
  };

  const handleCopy = useCallback(async (account: ModalPaymentAccount) => {
    const ok = await copyToClipboard(account.accountNumber);
    if (!ok) return;

    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    setCopiedId(account.id);
    copyTimerRef.current = window.setTimeout(() => {
      copyTimerRef.current = null;
      setCopiedId(null);
    }, 2000);
  }, []);

  return (
    <section
      aria-label="Payment Information"
      className="relative z-10 w-full max-w-full -mt-2.5 sm:-mt-3.5 [overflow-anchor:none]"
    >
      <div className="w-full max-w-full">
        {/* Exact TikTok-style Accordion Trigger Button */}
        <button
          type="button"
          onClick={handleToggle}
          aria-expanded={isOpen}
          aria-controls="payment-info-panel"
          aria-label="Show payment information"
          className="luxury-3d-btn luxury-3d-btn-social group relative flex items-center justify-between w-full max-w-full min-h-[54px] min-[375px]:min-h-[56px] px-3.5 min-[375px]:px-4 py-3 rounded-2xl bg-[#19181B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9A23B] cursor-pointer"
          style={{
            border:
              isButtonClicked || isOpen
                ? '1px solid rgba(255, 198, 109, 0.65)'
                : '1px solid rgba(233, 162, 59, 0.20)',
            boxShadow:
              isButtonClicked || isOpen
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
              <Wallet className="w-[18px] h-[18px] min-[375px]:w-5 min-[375px]:h-5" aria-hidden="true" />
            </div>

            <span className="text-[13.5px] min-[375px]:text-[14px] font-semibold text-[#F5F1E8] tracking-wide leading-tight truncate">
              {PAYMENT_MODAL_COPY.buttonLabel}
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

        {/* Smooth Auto-Height Payment Accordion Matching TikTok Section */}
        <div
          id="payment-info-panel"
          aria-hidden={!isOpen}
          className={`tiktok-accordion grid transition-[grid-template-rows,opacity] duration-250 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isOpen
              ? 'grid-rows-[1fr] opacity-100'
              : 'grid-rows-[0fr] opacity-0 pointer-events-none'
          }`}
        >
          <div className="min-h-0 overflow-hidden">
            <div className="pt-2.5 pb-0.5 space-y-2">
              {MODAL_PAYMENT_ACCOUNTS.map((account) => {
                const isCopied = copiedId === account.id;
                return (
                  <div
                    key={account.id}
                    className="relative flex items-center justify-between gap-2.5 w-full max-w-full px-3.5 min-[375px]:px-4 py-3 rounded-xl bg-[#19181B]"
                    style={{
                      border: isCopied
                        ? '1px solid rgba(255, 198, 109, 0.78)'
                        : '1px solid rgba(233, 162, 59, 0.24)',
                      boxShadow: isCopied
                        ? '0 0 18px rgba(233, 162, 59, 0.28), inset 0 1px 0 rgba(255, 198, 109, 0.24)'
                        : '0 6px 14px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 198, 109, 0.12)',
                    }}
                  >
                    {/* Left: Official Bank Logo + Account Details */}
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <div className="w-10 h-10 rounded-lg bg-white overflow-hidden flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(0,0,0,0.45)]">
                        <img
                          src={account.logoSrc}
                          alt={account.logoAlt}
                          className={account.logoImgClass}
                        />
                      </div>

                      <div className="min-w-0">
                        <p className="text-[13px] font-bold text-[#F5F1E8] tracking-wide leading-tight">
                          {account.title}
                        </p>
                        <p className="mt-0.5 text-[11px] font-medium text-[#A7A2A0] leading-tight truncate">
                          Account Name: <span className="text-[#F5F1E8]">{account.accountName}</span>
                        </p>
                        <p className="mt-0.5 font-mono tabular-nums text-[13px] min-[375px]:text-[13.5px] font-semibold text-[#FFC66D] tracking-wide truncate">
                          {account.accountNumber}
                        </p>
                      </div>
                    </div>

                    {/* Right: Compact Copy Button + Copied Confirmation */}
                    <button
                      type="button"
                      tabIndex={isOpen ? 0 : -1}
                      onClick={() => handleCopy(account)}
                      aria-label={account.copyAriaLabel}
                      className="luxury-3d-btn inline-flex items-center justify-center gap-1.5 min-w-[78px] min-h-[36px] px-2.5 py-1.5 rounded-lg text-[11.5px] font-semibold shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFC66D]"
                      style={
                        isCopied
                          ? {
                              background: 'linear-gradient(135deg, #FFC66D 0%, #E9A23B 100%)',
                              color: '#101014',
                              border: '1px solid rgba(255, 198, 109, 0.9)',
                            }
                          : {
                              background: '#101014',
                              color: '#FFC66D',
                              border: '1px solid rgba(233, 162, 59, 0.30)',
                            }
                      }
                    >
                      {isCopied ? (
                        <>
                          <Check className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
