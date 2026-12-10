import {ArrowUpRight} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {PrivacySettings} from '@/features/privacy/privacy-settings';
import {privacyCopy} from '@/features/privacy/privacy-copy';
import {ThemeToggle} from '@/features/theme/theme-toggle';
import {LanguagePicker} from './language-picker';
import {MobileNav} from './mobile-nav';
import {SectionNavigation} from './section-navigation';

export async function SiteHeader({locale}: {locale: Locale}) {
  const t = await getTranslations();
  const sectionLinks = [
    {id: 'work', label: t('work')},
    {id: 'experience', label: t('experience')},
    {id: 'skills', label: t('portfolio.skills')},
    {id: 'lab', label: t('lab')},
  ];
  const labels = {
    menu: t('menu'),
    closeMenu: t('closeMenu'),
    home: t('home'),
    language: t('language'),
    darkTheme: t('darkTheme'),
    contact: t('contact'),
  };

  return (
    <header className="site-header sticky top-0 z-5 py-[.8rem_.3rem]">
      <div className="wrap nav-shell relative grid max-w-full grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-[clamp(.55rem,1.5vw,1.4rem)] rounded-[1.15rem] border border-line bg-[var(--nav-surface)] px-[clamp(.6rem,1.4vw,1rem)] py-[.45rem] shadow-[0_.55rem_1.9rem_var(--nav-shadow)] backdrop-blur-[18px]">
        <a
          href="#top"
          className="nav-brand inline-flex min-w-0 max-w-full items-center justify-self-start gap-[.55rem] rounded-[var(--nav-control-r)]"
          aria-label={`${t('home')} · ${t('name')}`}
        >
          <span className="monogram" dir="ltr" aria-hidden="true">
            MK
          </span>
          <span className="nav-brand-name min-w-0 overflow-hidden text-[.84rem] font-extrabold text-ellipsis whitespace-nowrap">
            {t('name')}
          </span>
        </a>
        <SectionNavigation label={labels.home} links={sectionLinks}>
          <PrivacySettings copy={privacyCopy[locale]} />
        </SectionNavigation>
        <div className="nav-controls flex items-center justify-self-end gap-[.45rem]">
          <div className="nav-preferences box-border flex h-[var(--nav-control-h)] min-h-[var(--nav-control-h)] items-stretch rounded-[var(--nav-control-r)] border border-line bg-[var(--nav-chip)]">
            <LanguagePicker locale={locale} label={labels.language} />
            <ThemeToggle label={labels.darkTheme} />
          </div>
          <a
            href="#contact"
            className="nav-contact inline-flex h-[var(--nav-control-h)] min-h-[var(--nav-control-h)] items-center justify-center gap-[.4rem] rounded-[var(--nav-control-r)] px-[.7rem] text-[.76rem] font-extrabold whitespace-nowrap"
          >
            <span>{labels.contact}</span>
            <ArrowUpRight className="directional" size={16} aria-hidden="true" />
          </a>
          <MobileNav locale={locale} labels={labels} links={sectionLinks} />
        </div>
      </div>
    </header>
  );
}
