import {hasLocale} from 'next-intl';
import {getTranslations} from 'next-intl/server';
import {notFound} from 'next/navigation';
import {locales} from '@/i18n/routing';
import {getCaseStudy} from './project-details';
import {portfolioProjects} from './projects';

export async function resolveCaseStudy(params: Promise<{locale: string; project: string}>) {
  const {locale, project: slug} = await params;
  if (!hasLocale(locales, locale)) notFound();
  const index = portfolioProjects.findIndex(({id}) => id === slug);
  if (index < 0) notFound();
  const project = portfolioProjects[index];
  const study = getCaseStudy(locale, project.id);
  const t = await getTranslations({locale});
  return {locale, project, index, study, t, title: t(`projects.items.${project.titleKey}`)};
}
