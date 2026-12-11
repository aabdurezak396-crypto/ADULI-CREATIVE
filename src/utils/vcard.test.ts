import test from 'node:test';
import assert from 'node:assert/strict';
import { PROFILE_IDENTITY, SOCIAL_LINKS } from '../data/profile';
import {
  formatPhoneHref,
  getKhalidVCard,
  getSocialUrls,
  sanitizeVCardFilename,
} from './vcard';

test('profile identity preserves branding and contact details without email', () => {
  assert.equal(PROFILE_IDENTITY.brandName, 'ADULI CREATIVE');
  assert.equal(PROFILE_IDENTITY.name, 'Khalid');
  assert.equal(PROFILE_IDENTITY.jobTitle, 'Social Media Manager');
  assert.equal(PROFILE_IDENTITY.jobTitleUpper, 'SOCIAL MEDIA MANAGER');
  assert.equal(PROFILE_IDENTITY.badge, 'SOCIAL MEDIA MANAGER');
  assert.equal(PROFILE_IDENTITY.subtitle, 'CREATIVE DIGITAL IDENTITY');
  assert.equal(PROFILE_IDENTITY.phone, '+251933459547');
  assert.equal('email' in PROFILE_IDENTITY, false);
});

test('social links combine both TikTok accounts under one TikTok button', () => {
  assert.equal(SOCIAL_LINKS.length, 5);
  assert.deepEqual(
    SOCIAL_LINKS.map((s) => s.id),
    ['whatsapp', 'instagram', 'tiktok', 'telegram', 'snapchat']
  );
  const byId = Object.fromEntries(SOCIAL_LINKS.map((s) => [s.id, s]));

  assert.equal(byId.whatsapp.url, 'https://wa.me/251933459547');
  assert.equal(byId.whatsapp.handle, '+251933459547');

  assert.equal(byId.instagram.url, 'https://instagram.com/a_dulii_');
  assert.equal(byId.instagram.handle, '@a_dulii_');

  assert.equal(byId.telegram.url, 'https://t.me/official_adulii');
  assert.equal(byId.telegram.handle, '@official_adulii');

  assert.equal(byId.snapchat.url, 'https://snapchat.com/add/adulii_67');
  assert.equal(byId.snapchat.handle, '@adulii_67');

  assert.equal(byId.tiktok.platform, 'TikTok');
  assert.equal(byId.tiktok.subAccounts?.length, 2);
  assert.equal(byId.tiktok.subAccounts?.[0].label, '@aduli.creative');
  assert.equal(byId.tiktok.subAccounts?.[0].url, 'https://www.tiktok.com/@aduli.creative');
  assert.equal(byId.tiktok.subAccounts?.[0].handle, '@aduli.creative');
  assert.equal(byId.tiktok.subAccounts?.[1].label, '@adu_lii_');
  assert.equal(byId.tiktok.subAccounts?.[1].url, 'https://www.tiktok.com/@adu_lii_');
  assert.equal(byId.tiktok.subAccounts?.[1].handle, '@adu_lii_');
});

test('contact href formatter and vCard output exclude email and include all URLs', () => {
  assert.equal(formatPhoneHref('+251 933-459-547'), 'tel:+251933459547');

  const urls = getSocialUrls();
  assert.equal(urls.length, 6);
  assert.ok(urls.includes('https://www.tiktok.com/@aduli.creative'));
  assert.ok(urls.includes('https://www.tiktok.com/@adu_lii_'));

  const vcard = getKhalidVCard();
  assert.ok(vcard.startsWith('BEGIN:VCARD\r\nVERSION:3.0\r\n'));
  assert.ok(vcard.includes('FN:Khalid\r\n'));
  assert.ok(vcard.includes('ORG:ADULI CREATIVE\r\n'));
  assert.ok(vcard.includes('TITLE:Social Media Manager\r\n'));
  assert.ok(vcard.includes('TEL;TYPE=CELL,VOICE:+251933459547\r\n'));
  assert.equal(vcard.includes('EMAIL;'), false);
  assert.ok(vcard.endsWith('END:VCARD'));
  assert.equal(sanitizeVCardFilename('ADULI CREATIVE'), 'aduli-creative.vcf');
});
