import React from 'react';
import { SocialPlatform } from '../data/profile';

export function DecorativeVerifiedEmblem({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="amberGoldBadgeGrad" x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFC66D" />
          <stop offset="52%" stopColor="#E9A23B" />
          <stop offset="100%" stopColor="#A66A14" />
        </linearGradient>
      </defs>
      <path
        d="M12 2L14.4 3.7L17.3 3.4L18.4 6.1L21 7.6L20.6 10.5L22 13L20.1 15.2L20.1 18.1L17.4 19.2L15.7 21.6L12.8 21L10.3 22.2L8.1 20.3L5.2 20.1L4.2 17.4L1.8 15.7L2.4 12.8L1.2 10.3L3.2 8.2L3.4 5.3L6.1 4.3L7.9 2L10.8 2.6L12 2Z"
        fill="url(#amberGoldBadgeGrad)"
      />
      <path
        d="M8.5 12.2L10.9 14.6L15.8 9.6"
        stroke="#101014"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SocialPlatformIcon({
  platform,
  className = 'w-5 h-5',
}: {
  platform: SocialPlatform;
  className?: string;
}) {
  switch (platform) {
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3.2C7.14 3.2 3.2 7.08 3.2 11.86C3.2 13.56 3.7 15.14 4.56 16.48L3.4 20.8L7.85 19.66C9.12 20.36 10.52 20.74 12 20.74C16.86 20.74 20.8 16.86 20.8 12.08C20.8 7.3 16.86 3.2 12 3.2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M9.35 8.85C9.15 8.42 8.94 8.41 8.75 8.4H8.24C8.05 8.4 7.75 8.47 7.5 8.74C7.25 9.01 6.55 9.65 6.55 10.95C6.55 12.25 7.52 13.5 7.66 13.68C7.8 13.86 9.52 16.58 12.24 17.64C14.5 18.52 14.96 18.35 15.45 18.3C15.94 18.25 17.02 17.66 17.24 17.04C17.46 16.42 17.46 15.9 17.4 15.79C17.34 15.68 17.16 15.61 16.88 15.48C16.6 15.35 15.26 14.69 15.01 14.6C14.76 14.51 14.58 14.47 14.4 14.74C14.22 15.01 13.71 15.61 13.55 15.79C13.39 15.97 13.24 15.99 12.96 15.86C12.68 15.73 11.79 15.44 10.74 14.51C9.92 13.79 9.37 12.9 9.21 12.63C9.05 12.36 9.19 12.22 9.33 12.08C9.45 11.96 9.61 11.76 9.74 11.6C9.88 11.44 9.93 11.33 10.02 11.15C10.11 10.97 10.06 10.81 10 10.68C9.93 10.55 9.41 9.21 9.35 8.85Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'telegram':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M20.66 4.62L3.54 11.24C2.38 11.71 2.39 12.36 3.33 12.65L7.72 14.02L17.88 7.61C18.36 7.31 18.8 7.47 18.44 7.79L10.21 15.22L9.9 19.74C10.35 19.74 10.55 19.53 10.8 19.29L12.97 17.18L17.48 20.51C18.31 20.97 18.91 20.73 19.12 19.74L22.07 5.83C22.37 4.62 21.61 4.24 20.66 4.62Z"
            fill="currentColor"
          />
        </svg>
      );

    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <rect
            x="3.2"
            y="3.2"
            width="17.6"
            height="17.6"
            rx="5.2"
            stroke="currentColor"
            strokeWidth="1.9"
          />
          <circle cx="12" cy="12" r="4.1" stroke="currentColor" strokeWidth="1.9" />
          <circle cx="17.3" cy="6.7" r="1.15" fill="currentColor" />
        </svg>
      );

    case 'snapchat':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M12 3.3C9.1 3.3 7.2 5.45 7.2 8.4V10.6C6.45 10.82 5.8 10.75 5.45 10.58C5.08 10.4 4.66 10.62 4.6 11.02C4.54 11.42 4.86 11.78 5.45 12.02C6.2 12.33 6.82 12.66 6.72 13.28C6.54 14.34 5.26 15.72 3.74 16.26C3.38 16.39 3.22 16.84 3.5 17.12C4.14 17.75 5.38 18.14 6.75 18.3C7.05 18.34 7.28 18.62 7.42 18.92C7.66 19.44 8.26 19.72 8.95 19.58C9.74 19.42 10.72 20.6 12 20.6C13.28 20.6 14.26 19.42 15.05 19.58C15.74 19.72 16.34 19.44 16.58 18.92C16.72 18.62 16.95 18.34 17.25 18.3C18.62 18.14 19.86 17.75 20.5 17.12C20.78 16.84 20.62 16.39 20.26 16.26C18.74 15.72 17.46 14.34 17.28 13.28C17.18 12.66 17.8 12.33 18.55 12.02C19.14 11.78 19.46 11.42 19.4 11.02C19.34 10.62 18.92 10.4 18.55 10.58C18.2 10.75 17.55 10.82 16.8 10.6V8.4C16.8 5.45 14.9 3.3 12 3.3Z"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'tiktok':
      return (
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
          <path
            d="M15.4 3.5V14.3C15.4 16.56 13.56 18.4 11.3 18.4C9.04 18.4 7.2 16.56 7.2 14.3C7.2 12.04 9.04 10.2 11.3 10.2C11.76 10.2 12.2 10.28 12.62 10.42"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15.4 3.5C15.66 6.18 17.52 8.24 19.9 8.55"
            stroke="currentColor"
            strokeWidth="2.1"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
