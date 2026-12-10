import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {AboutSection} from '@/features/about/about-section';
import {ContactSection} from '@/features/contact/contact-section';
import {LabSection} from '@/features/experience-lab/lab-section';
import {ExperienceSection} from '@/features/experience/experience-section';
import {ScrollEffects} from '@/features/home/scroll-effects';
import {HeroSection} from '@/features/narrative/hero-section';
import {NarrativeOverlay} from '@/features/narrative/narrative-overlay';
import {SiteHeader} from '@/features/navigation/site-header';
import {ProjectsSection} from '@/features/projects/projects-section';
import {SkillsSection} from '@/features/skills/skills-section';
import {locales} from '@/i18n/routing';
import {languages} from '@/shared/site';

export default async function PortfolioPage({params}: PageProps<'/[locale]'>) {
  const {locale} = await params;
  if (!hasLocale(locales, locale)) notFound();
  setRequestLocale(locale);

  const t = await getTranslations();
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: languages[locale],
    inLanguage: locale,
    mainEntity: {
      '@type': 'Person',
      name: t('name'),
      jobTitle: t('role'),
      description: t('aboutText'),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(profile).replace(/</g, '\\u003c')}}
      />
      <a className="skip-link" href="#main">
        {t('skip')}
      </a>
      <div id="top" />
      <SiteHeader locale={locale} />
      <main id="main">
        <NarrativeOverlay />
        <HeroSection />
        <AboutSection />
        <ProjectsSection locale={locale} />
        <ExperienceSection locale={locale} />
        <SkillsSection />
        <LabSection locale={locale} />
        <ContactSection />
      </main>
      <ScrollEffects />
    </>
  );
}
