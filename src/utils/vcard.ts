import { PROFILE_IDENTITY, SOCIAL_LINKS } from '../data/profile';

export interface VCardInput {
  fullName: string;
  organization: string;
  title: string;
  phone: string;
  urls?: string[];
}

export function formatPhoneHref(phone: string): string {
  const normalized = phone.replace(/[^\d+]/g, '');
  return `tel:${normalized}`;
}

export function buildVCardContent(input: VCardInput): string {
  const lines = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${input.fullName}`,
    `N:${input.fullName};;;;`,
    `ORG:${input.organization}`,
    `TITLE:${input.title}`,
    `TEL;TYPE=CELL,VOICE:${input.phone}`,
  ];

  if (input.urls && input.urls.length > 0) {
    for (const url of input.urls) {
      lines.push(`URL:${url}`);
    }
  }

  lines.push('END:VCARD');
  return lines.join('\r\n');
}

export function getSocialUrls(): string[] {
  const urls: string[] = [];
  for (const item of SOCIAL_LINKS) {
    if (item.url) {
      urls.push(item.url);
    }
    if (item.subAccounts) {
      for (const sub of item.subAccounts) {
        urls.push(sub.url);
      }
    }
  }
  return urls;
}

export function getKhalidVCard(): string {
  return buildVCardContent({
    fullName: PROFILE_IDENTITY.name,
    organization: PROFILE_IDENTITY.brandName,
    title: PROFILE_IDENTITY.jobTitle,
    phone: PROFILE_IDENTITY.phone,
    urls: getSocialUrls(),
  });
}

export function sanitizeVCardFilename(brandName: string): string {
  const slug = brandName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return `${slug || 'contact'}.vcf`;
}
