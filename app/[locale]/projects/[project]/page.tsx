import type {Metadata} from 'next';
import {setRequestLocale} from 'next-intl/server';
import {CaseStudyPage} from '@/features/projects/case-study-page';
import {portfolioProjects, projectPath} from '@/features/projects/projects';
import {resolveCaseStudy} from '@/features/projects/resolve-case-study';
import {locales} from '@/i18n/routing';
import {siteUrl} from '@/shared/site';

type Props = PageProps<'/[locale]/projects/[project]'>;

export function generateStaticParams() {
  return portfolioProjects.map(({id}) => ({project: id}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, project, study, title} = await resolveCaseStudy(params);
  const url = new URL(projectPath(locale, project.id), siteUrl);
  const cover = study.gallery ? study.gallery[0] : project.image;
  return {
    title,
    description: study.summary,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(
        locales.map((language) => [language, new URL(projectPath(language, project.id), siteUrl).href]),
      ),
    },
    openGraph: {
      title,
      description: study.summary,
      url,
      type: 'article',
      images: cover ? [{url: cover.src, alt: cover.alt}] : undefined,
    },
  };
}

export default async function ProjectPage({params}: Props) {
  const details = await resolveCaseStudy(params);
  setRequestLocale(details.locale);

  return <CaseStudyPage details={details} />;
}
