import {locales} from '@/i18n/routing';

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000');
export const languages = Object.fromEntries([
  ...locales.map((locale) => [locale, new URL('/' + locale, siteUrl).href]),
  ['x-default', new URL('/en', siteUrl).href],
]);
