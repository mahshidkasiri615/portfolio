import type {Metadata} from 'next';
import {ArrowDown, ArrowLeft, ArrowRight, Braces, ChartNoAxesCombined, CircleCheck, Layers3, Lightbulb, Network, Wrench} from 'lucide-react';
import {hasLocale} from 'next-intl';
import {getTranslations, setRequestLocale} from 'next-intl/server';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {LanguagePicker} from '@/components/language-picker';
import {PrivacySettings} from '@/components/privacy-settings';
import {ProjectGallery} from '@/components/projects/project-gallery';
import {ThemeToggle} from '@/components/theme-toggle';
import {locales} from '@/i18n/routing';
import {detailLanguage, getCaseStudy} from '@/lib/project-details';
import {portfolioProjects, projectPath, projectTitleParts} from '@/lib/projects';
import {privacyCopy} from '@/lib/privacy-copy';
import {siteUrl} from '@/lib/site';
import styles from './project.module.css';

type Props = {params: Promise<{locale: string; project: string}>};

export function generateStaticParams() {
  return portfolioProjects.map(({id}) => ({project: id}));
}

async function resolveProject(params: Props['params']) {
  const {locale, project: slug} = await params;
  if (!hasLocale(locales, locale)) notFound();
  const index = portfolioProjects.findIndex(({id}) => id === slug);
  if (index < 0) notFound();
  const project = portfolioProjects[index];
  const study = getCaseStudy(locale, project.id);
  const t = await getTranslations({locale});
  return {locale, project, index, study, t, title: t(`projects.items.${project.titleKey}`)};
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {locale, project, study, title} = await resolveProject(params);
  const url = new URL(projectPath(locale, project.id), siteUrl);
  const cover = study.gallery ? study.gallery[0] : project.image;
  return {
    title,
    description: study.summary,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((language) => [language, new URL(projectPath(language, project.id), siteUrl).href])),
    },
    openGraph: {
      title, description: study.summary, url, type: 'article',
      images: cover ? [{url: cover.src, alt: cover.alt}] : undefined,
    },
  };
}

const labels = {
  fa: {
    back: 'همه‌ی پروژه‌ها', summary: 'نقش من', panels: 'پنل‌های لیندم',
    work: 'کارهایی که انجام دادم', tools: 'ابزار و روش‌های توسعه', challenges: 'چالش‌ها و راه‌حل‌ها',
    architecture: 'معماری و جریان داده', quality: 'تست و کیفیت', outcomes: 'دستاوردها', learnings: 'آموخته‌ها',
    pending: 'جزئیات این بخش در حال آماده‌سازی‌اند.',
    next: 'پروژه‌ی بعدی', contents: 'بخش‌های این صفحه', frontend: 'توسعه‌ی فرانت‌اند', debugging: 'عیب‌یابی فرانت‌اند',
    language: 'این مطالعه‌ی موردی به انگلیسی نمایش داده می‌شود. نسخه‌ی فارسی',
  },
  en: {
    back: 'All projects', summary: 'My role', panels: 'Lyndom Portals',
    work: 'What I worked on', tools: 'Tools and development practices', challenges: 'Challenges and solutions',
    architecture: 'Architecture and data flow', quality: 'Testing and quality', outcomes: 'Outcomes', learnings: 'Lessons learned',
    pending: 'Details for this section are being prepared.',
    next: 'Next project', contents: 'On this page', frontend: 'Frontend development', debugging: 'Frontend debugging',
    language: 'This case study is shown in English. Read in Persian',
  },
};

export default async function ProjectPage({params}: Props) {
  const {locale, project, index, study, t, title} = await resolveProject(params);
  const [name, description] = projectTitleParts(title);
  setRequestLocale(locale);
  const language = detailLanguage(locale);
  const copy = labels[language];
  const workTitle = t('work');
  const next = portfolioProjects[(index + 1) % portfolioProjects.length];
  const shots = study.gallery ?? (project.image ? [{...project.image, title}] : []);
  const sections = [
    ...(study.panels ? [{id: 'panels', label: copy.panels, Icon: Layers3, entries: study.panels}] : []),
    {id: 'implementation', label: copy.work, Icon: Layers3, entries: study.work},
    {id: 'architecture', label: copy.architecture, Icon: Network, entries: study.architecture ?? []},
    {id: 'challenges', label: copy.challenges, Icon: Wrench, entries: study.challenges},
    {id: 'quality', label: copy.quality, Icon: CircleCheck, entries: study.quality ?? []},
    {id: 'outcomes', label: copy.outcomes, Icon: ChartNoAxesCombined, entries: study.outcomes ?? []},
    {id: 'learnings', label: copy.learnings, Icon: Lightbulb, entries: study.learnings ?? []},
  ];

  return (
    <>
      <a className="skip-link" href="#case-main">{t('skip')}</a>
      <header className={styles.top}>
        <div className={`wrap ${styles.topInner}`} data-privacy-control>
          <Link className={styles.back} href={`/${locale}#work`}>
            <ArrowLeft className="directional" size={17} aria-hidden="true"/>
            {workTitle}
          </Link>
          <PrivacySettings copy={privacyCopy[locale]}/>
          <div className={`nav-preferences ${styles.controls}`}>
            <LanguagePicker locale={locale} label={t('language')}/>
            <ThemeToggle label={t('darkTheme')}/>
          </div>
        </div>
      </header>

      <main id="case-main" className={styles.page}>
        <article className="wrap">
          <div className={styles.hero} data-preview={shots.length > 0}>
            <div className={styles.intro}>
              <span className={styles.category} lang={language}><Braces size={16} aria-hidden="true"/>{project.role === 'debug' ? copy.debugging : copy.frontend}</span>
              <h1 className={styles.title} aria-label={title}>
                {name}{description && <span className={styles.subtitle}>{description}</span>}
              </h1>
              <div className={styles.role} lang={language} dir={language === 'fa' ? 'rtl' : 'ltr'}>
                <h2>{copy.summary}</h2>
                <p>{study.summary}</p>
              </div>
              <a className={styles.jump} href="#implementation" lang={language}><ArrowDown size={16} aria-hidden="true"/>{copy.work}</a>
              {locale !== 'en' && locale !== 'fa' && (
                <p className={styles.language} lang="en" dir="ltr"><Link href={projectPath('fa', project.id)}>{copy.language}</Link></p>
              )}
            </div>

            {shots.length > 0 && <ProjectGallery key={project.id} shots={shots} language={language}/>}
          </div>

          <div className={styles.body} lang={language} dir={language === 'fa' ? 'rtl' : 'ltr'}>
            <aside className={styles.rail}>
              <nav className={styles.index} aria-label={copy.contents}>
                {sections.map(({id,label})=><a href={`#${id}`} key={id}>{label}<ArrowDown size={15} aria-hidden="true"/></a>)}
                <a href="#tools">{copy.tools}<ArrowDown size={15} aria-hidden="true"/></a>
              </nav>
            </aside>

            <div className={styles.sections}>
              {sections.map(({id,label,Icon,entries})=>(
                <section className={styles.section} aria-labelledby={`${id}-title`} id={id} key={id}>
                  <h2 id={`${id}-title`}><Icon size={20} aria-hidden="true"/>{label}</h2>
                  {entries.length ? (
                    <ul className={styles.entries} data-kind={id}>
                      {entries.map(([heading,description])=>(
                        <li key={heading}><h3>{heading}</h3><p>{description}</p></li>
                      ))}
                    </ul>
                  ) : <p className={styles.pending}>{copy.pending}</p>}
                </section>
              ))}
              <section className={styles.section} id="tools" aria-labelledby="tools-title">
                <h2 id="tools-title"><Braces size={20} aria-hidden="true"/>{copy.tools}</h2>
                <ul className={styles.tools}>{study.tools.map(tool=><li key={tool}><bdi>{tool}</bdi></li>)}</ul>
              </section>
            </div>
          </div>

          <footer className={styles.foot}>
            <Link href={`/${locale}#work`} className={styles.back}><ArrowLeft className="directional" size={17} aria-hidden="true"/><span lang={language}>{copy.back}</span></Link>
            <Link href={projectPath(locale, next.id)} className={styles.next}>
              <span><small lang={language}>{copy.next}</small><strong>{t(`projects.items.${next.titleKey}`)}</strong></span>
              <ArrowRight className="directional" size={20} aria-hidden="true"/>
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
