import {locales} from '@/i18n/routing';

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');
export const languages = Object.fromEntries([...locales.map(locale => [locale, new URL('/'+locale, siteUrl).href]), ['x-default',new URL('/en',siteUrl).href]]);
export const contactEmail = process.env.PORTFOLIO_EMAIL || 'mahshidkasiri615@gmail.com';
export const contactPhone = '09375868599';
export const telegramUsername = 'mahshid_kasirii';

export const contact = {
  email: `mailto:${contactEmail}`,
  linkedin: process.env.PORTFOLIO_LINKEDIN || 'https://www.linkedin.com/in/mahshid-kasiri-88',
  phone: 'tel:+989375868599',
  telegram: `https://t.me/${telegramUsername}`,
  github: process.env.PORTFOLIO_GITHUB,
  resume: process.env.PORTFOLIO_RESUME,
};
