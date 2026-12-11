export interface ModalPaymentAccount {
  id: string;
  title: string;
  subtitle: string;
  logoSrc: string;
  logoAlt: string;
  logoImgClass: string;
  accountName: string;
  numberLabel: string;
  accountNumber: string;
  copyAriaLabel: string;
}

export const PAYMENT_MODAL_COPY = {
  buttonLabel: 'PAYMENT INFO',
  modalTitle: 'PAYMENT INFO',
  modalSubtitle: 'Choose a payment account below and tap copy.',
  copiedMessage: 'Copied successfully',
} as const;

export const MODAL_PAYMENT_ACCOUNTS: ModalPaymentAccount[] = [
  {
    id: 'telebirr',
    title: 'TELEBIRR',
    subtitle: 'Mobile Money',
    logoSrc: '/assets/aistudio/Screen_Shot_2026-12-04_at_4.15.01_PM_84d4e429.png',
    logoAlt: 'Telebirr Logo',
    logoImgClass: 'w-full h-full object-contain scale-[1.18]',
    accountName: 'Adil',
    numberLabel: 'Phone',
    accountNumber: '0933459547',
    copyAriaLabel: 'Copy Telebirr phone number 0933459547',
  },
  {
    id: 'cbe',
    title: 'CBE',
    subtitle: 'Commercial Bank of Ethiopia',
    logoSrc: '/assets/aistudio/Screen_Shot_2026-12-04_at_4.06.28_PM_fda8c86d.png',
    logoAlt: 'CBE Logo',
    logoImgClass: 'w-full h-full object-contain p-0.5',
    accountName: 'Adil',
    numberLabel: 'Account Number',
    accountNumber: '1000723964357',
    copyAriaLabel: 'Copy CBE account number 1000723964357',
  },
];
