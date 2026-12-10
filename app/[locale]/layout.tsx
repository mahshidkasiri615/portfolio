import type {Metadata} from 'next';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {isRTL, locales, type Locale} from '@/i18n/routing';
import {languages, siteUrl} from '@/shared/site';
import {fontLinks, fontStyle} from '@/shared/fonts';
import {themeBootstrap} from '@/features/theme/theme';
import {MicrosoftClarity} from '@/features/privacy/microsoft-clarity';
import '../globals.css';

type Props = {params: Promise<{locale: string}>};
const ogLocales = {
  en: 'en_US',
  fa: 'fa_IR',
  ar: 'ar_SA',
  de: 'de_DE',
  fr: 'fr_FR',
  es: 'es_ES',
  zh: 'zh_CN',
  ja: 'ja_JP',
  ru: 'ru_RU',
  tr: 'tr_TR',
};
export const generateStaticParams = () => locales.map((locale) => ({locale}));

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale} = await params;
  if (!hasLocale(locales, locale)) notFound();
  const t = await getTranslations({locale});
  const title = `${t('name')} · ${t('role')}`;
  const description = t('heroText');
  return {
    title,
    description,
    metadataBase: siteUrl,
    alternates: {canonical: languages[locale], languages},
    openGraph: {
      type: 'website',
      title,
      description,
      url: languages[locale],
      locale: ogLocales[locale],
      alternateLocale: locales.filter((it) => it !== locale).map((it) => ogLocales[it]),
      images: [{url: '/routing-social.jpg', width: 1200, height: 630, alt: title}],
    },
    twitter: {card: 'summary_large_image', title, description, images: ['/routing-social.jpg']},
    icons: {icon: '/icon.svg'},
  };
}
export default async function Layout({children, params}: Props & {children: React.ReactNode}) {
  const {locale} = await params;
  if (!hasLocale(locales, locale)) notFound();
  setRequestLocale(locale);
  return (
    <html
      suppressHydrationWarning
      lang={locale}
      dir={isRTL(locale) ? 'rtl' : 'ltr'}
      style={fontStyle(locale as Locale)}
    >
      <head>
        <script dangerouslySetInnerHTML={{__html: themeBootstrap}} />
        {fontLinks(locale).map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </head>
      <body>
        {children}
        <MicrosoftClarity />
      </body>
    </html>
  );
}
