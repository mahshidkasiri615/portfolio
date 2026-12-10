import type {MetadataRoute} from 'next';
import {locales} from '@/i18n/routing';
import {languages, siteUrl} from '@/shared/site';
import {portfolioProjects, projectPath} from '@/features/projects/projects';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const projects = portfolioProjects.flatMap(({id}) => {
    const translations = Object.fromEntries(
      locales.map((locale) => [locale, new URL(projectPath(locale, id), siteUrl).href]),
    );
    return locales.map((locale) => ({url: translations[locale], alternates: {languages: translations}}));
  });
  return [...locales.map((locale) => ({url: languages[locale], alternates: {languages}})), ...projects];
}
