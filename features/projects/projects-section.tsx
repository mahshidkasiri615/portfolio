import {getTranslations} from 'next-intl/server';
import {isRTL, type Locale} from '@/i18n/routing';
import {portfolioProjects} from './projects';
import {SelectedProjectsSection} from './selected-projects';

export async function ProjectsSection({locale}: {locale: Locale}) {
  const t = await getTranslations();
  const titles = Object.fromEntries(
    portfolioProjects.map(({titleKey}) => [titleKey, t(`projects.items.${titleKey}`)]),
  );

  return (
    <SelectedProjectsSection title={t('workTitle')} titles={titles} locale={locale} rtl={isRTL(locale)} />
  );
}
