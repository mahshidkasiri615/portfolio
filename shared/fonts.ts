import type {CSSProperties} from 'react';
import type {Locale} from '@/i18n/routing';

const scripts = {
  fa: 'iransans',
  ar: 'noto-sans-arabic',
  zh: 'noto-sans-sc',
  ja: 'noto-sans-jp',
} as const;

const names = {
  fa: 'IRANSans',
  ar: 'Noto Sans Arabic Variable',
  zh: 'Noto Sans SC Variable',
  ja: 'Noto Sans JP Variable',
} as const;

function hasScript(locale: Locale): locale is keyof typeof scripts {
  return Object.hasOwn(scripts, locale);
}

export function fontLinks(locale: Locale) {
  if (locale === 'fa') return ['/fonts/iransans/index.css'];
  return hasScript(locale)
    ? [`/fonts/${scripts[locale]}/index.css`]
    : ['/fonts/manrope/index.css', '/fonts/cormorant-garamond/index.css'];
}

export function fontStyle(locale: Locale): CSSProperties {
  const script = hasScript(locale) ? `"${names[locale]}", system-ui, sans-serif` : null;
  // Persian: IRANSans for both body and titles
  const display = locale === 'fa' ? '"IRANSans", system-ui, sans-serif' : script;
  return {
    '--sans': script ?? '"Manrope Variable", system-ui, sans-serif',
    '--display': display ?? '"Cormorant Garamond Variable", Georgia, serif',
  } as CSSProperties;
}
