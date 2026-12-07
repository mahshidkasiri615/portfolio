import {defineRouting} from 'next-intl/routing';
export const languageNames = {en:'English',fa:'فارسی',ar:'العربية',de:'Deutsch',fr:'Français',es:'Español',zh:'简体中文',ja:'日本語',ru:'Русский',tr:'Türkçe'} as const;
export type Locale = keyof typeof languageNames;
export const locales = Object.keys(languageNames) as Locale[];
export const isRTL = (locale: Locale) => locale === 'fa' || locale === 'ar';
export const routing = defineRouting({ locales, defaultLocale: 'en', localePrefix: 'always', localeCookie: { maxAge: 31536000 }, alternateLinks: false });