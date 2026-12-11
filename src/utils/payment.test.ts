import test from 'node:test';
import assert from 'node:assert/strict';
import { MODAL_PAYMENT_ACCOUNTS, PAYMENT_MODAL_COPY } from '../data/payments';

test('payment modal copy and account entries match exact user specifications', () => {
  assert.equal(PAYMENT_MODAL_COPY.buttonLabel, 'PAYMENT INFO');
  assert.equal(PAYMENT_MODAL_COPY.copiedMessage, 'Copied successfully');
  assert.equal(MODAL_PAYMENT_ACCOUNTS.length, 2);

  const [telebirr, cbe] = MODAL_PAYMENT_ACCOUNTS;

  assert.equal(telebirr.title, 'TELEBIRR');
  assert.equal(telebirr.accountName, 'Adil');
  assert.equal(telebirr.accountNumber, '0933459547');
  assert.equal(
    telebirr.logoSrc,
    '/assets/aistudio/Screen_Shot_2026-12-04_at_4.15.01_PM_84d4e429.png'
  );

  assert.equal(cbe.title, 'CBE');
  assert.equal(cbe.accountName, 'Adil');
  assert.equal(cbe.accountNumber, '1000723964357');
  assert.equal(
    cbe.logoSrc,
    '/assets/aistudio/Screen_Shot_2026-12-04_at_4.06.28_PM_fda8c86d.png'
  );
});
