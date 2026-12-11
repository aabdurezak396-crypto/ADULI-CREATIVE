export type SocialPlatform = 'whatsapp' | 'telegram' | 'instagram' | 'snapchat' | 'tiktok';

export interface TikTokAccountOption {
  id: string;
  label: string;
  handle: string;
  url: string;
  ariaLabel: string;
}

export interface SocialLinkItem {
  id: string;
  icon: SocialPlatform;
  platform: string;
  handle?: string;
  url?: string;
  ariaLabel: string;
  subAccounts?: TikTokAccountOption[];
}

export const PROFILE_IDENTITY = {
  brandName: 'ADULI CREATIVE',
  name: 'Khalid',
  footerTagline: 'ONE TAP. YOUR CREATIVE WORLD.',
  jobTitle: 'Social Media Manager',
  jobTitleUpper: 'SOCIAL MEDIA MANAGER',
  subtitle: 'CREATIVE DIGITAL IDENTITY',
  badge: 'SOCIAL MEDIA MANAGER',
  phone: '+251933459547',
  logoSrc: '/assets/aduli-logo-amber.png',
  avatarSrc: '/assets/aistudio/IMG_4088_2e8b77fd.JPG',
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'whatsapp',
    icon: 'whatsapp',
    platform: 'WhatsApp',
    handle: '+251933459547',
    url: 'https://wa.me/251933459547',
    ariaLabel: 'Chat on WhatsApp',
  },
  {
    id: 'instagram',
    icon: 'instagram',
    platform: 'Instagram',
    handle: '@a_dulii_',
    url: 'https://instagram.com/a_dulii_',
    ariaLabel: 'Open Instagram profile',
  },
  {
    id: 'tiktok',
    icon: 'tiktok',
    platform: 'TikTok',
    ariaLabel: 'Choose TikTok account',
    subAccounts: [
      {
        id: 'tiktok-1',
        label: '@aduli.creative',
        handle: '@aduli.creative',
        url: 'https://www.tiktok.com/@aduli.creative',
        ariaLabel: 'Open TikTok @aduli.creative',
      },
      {
        id: 'tiktok-2',
        label: '@adu_lii_',
        handle: '@adu_lii_',
        url: 'https://www.tiktok.com/@adu_lii_',
        ariaLabel: 'Open TikTok @adu_lii_',
      },
    ],
  },
  {
    id: 'telegram',
    icon: 'telegram',
    platform: 'Telegram',
    handle: '@official_adulii',
    url: 'https://t.me/official_adulii',
    ariaLabel: 'Open Telegram profile',
  },
  {
    id: 'snapchat',
    icon: 'snapchat',
    platform: 'Snapchat',
    handle: '@adulii_67',
    url: 'https://snapchat.com/add/adulii_67',
    ariaLabel: 'Open Snapchat profile',
  },
];
