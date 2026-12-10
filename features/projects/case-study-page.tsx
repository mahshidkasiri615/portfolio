import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Braces,
  ChartNoAxesCombined,
  CircleCheck,
  Layers3,
  Lightbulb,
  Network,
  Wrench,
} from 'lucide-react';
import Link from 'next/link';
import {LanguagePicker} from '@/features/navigation/language-picker';
import {PrivacySettings} from '@/features/privacy/privacy-settings';
import {privacyCopy} from '@/features/privacy/privacy-copy';
import {ThemeToggle} from '@/features/theme/theme-toggle';
import {cn} from '@/shared/cn';
import {caseStudyCopy} from './case-study-copy';
import {detailLanguage} from './project-details';
import {ProjectGallery} from './project-gallery';
import {portfolioProjects, projectPath, projectTitleParts} from './projects';
import type {resolveCaseStudy} from './resolve-case-study';

export function CaseStudyPage({details}: {details: Awaited<ReturnType<typeof resolveCaseStudy>>}) {
  const {locale, project, index, study, t, title} = details;
  const [name, description] = projectTitleParts(title);
  const language = detailLanguage(locale);
  const copy = caseStudyCopy[language];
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
      <a className="skip-link" href="#case-main">
        {t('skip')}
      </a>
      <header className="case-top sticky top-0 z-20 border-b border-line bg-[color-mix(in_srgb,var(--bg)_90%,transparent)] backdrop-blur-[16px]">
        <div
          className="case-top-inner wrap grid min-h-[4.25rem] grid-cols-[minmax(4.5rem,1fr)_minmax(0,max-content)_minmax(4.5rem,1fr)] items-center gap-[.55rem]"
          data-privacy-control
        >
          <Link
            className="case-back inline-flex w-fit min-w-0 items-center gap-[.55rem] text-[.88rem] font-[720] leading-[1.45] text-muted [overflow-wrap:anywhere] hover:text-accent [&_svg]:shrink-0"
            href={`/${locale}#work`}
            prefetch={false}
          >
            <ArrowLeft className="directional" size={17} aria-hidden="true" />
            {workTitle}
          </Link>
          <PrivacySettings copy={privacyCopy[locale]} />
          <div className="nav-preferences case-controls justify-self-end">
            <LanguagePicker locale={locale} label={t('language')} />
            <ThemeToggle label={t('darkTheme')} />
          </div>
        </div>
      </header>

      <main id="case-main" className="case-page [--case-border:color-mix(in_oklab,var(--accent)_41%,var(--line))] [--case-glow:var(--theme-light,#AA8BC93B)_var(--theme-dark,#8B60993D)]">
        <article className="wrap">
          <div
            className={cn(
              'case-hero relative isolate grid min-h-[26rem] items-center gap-[clamp(2rem,4vw,4.6rem)] border-b border-line py-[clamp(3rem,7vw,7.5rem)_clamp(2.8rem,6vw,6rem)] before:pointer-events-none before:absolute before:inset-[3%_0_0] before:-z-1 before:bg-[radial-gradient(ellipse_at_63%_46%,var(--case-glow),transparent_66%)] before:content-[""] max-[860px]:min-h-0',
              shots.length > 0 && 'grid-cols-1 min-[861px]:grid-cols-[minmax(0,.82fr)_minmax(0,1.18fr)]',
            )}
            data-preview={shots.length > 0}
          >
            <div className="case-intro min-w-0">
              <span className="case-category inline-flex items-center gap-[.55rem] text-[.79rem] font-[760] text-accent" lang={language}>
                <Braces size={16} aria-hidden="true" />
                {project.role === 'debug' ? copy.debugging : copy.frontend}
              </span>
              <h1
                className="case-title my-[.9rem_1.55rem] max-w-[22ch] text-[clamp(2.15rem,4.2vw,3.75rem)] font-medium leading-[1.1] tracking-[-.028em] text-balance [overflow-wrap:anywhere] [:lang(fa)_&]:text-[clamp(1.8rem,3.6vw,3rem)] [:lang(fa)_&]:font-medium [:lang(fa)_&]:leading-[1.32] [:lang(fa)_&]:tracking-normal [:lang(ar)_&]:text-[clamp(1.8rem,3.6vw,3rem)] [:lang(ar)_&]:font-medium [:lang(ar)_&]:leading-[1.32] [:lang(ar)_&]:tracking-normal"
                aria-label={title}
              >
                {name}
                {description && (
                  <span className="case-subtitle mt-[.6rem] block max-w-[38ch] font-sans text-[clamp(.93rem,1.65vw,1.25rem)] font-[550] leading-[1.55] tracking-normal text-muted">
                    {description}
                  </span>
                )}
              </h1>
              <div
                className="case-role w-[min(100%,36rem)] border-s border-[var(--case-border)] ps-4"
                lang={language}
                dir={language === 'fa' ? 'rtl' : 'ltr'}
              >
                <h2 className="mb-[.3rem] font-sans text-[.86rem] font-[760] leading-[1.5] tracking-normal text-accent">
                  {copy.summary}
                </h2>
                <p className="text-[clamp(.99rem,1.4vw,1.14rem)] leading-[1.78] text-muted">{study.summary}</p>
              </div>
              <a
                className="case-jump mt-[1.1rem] inline-flex min-h-11 w-fit items-center gap-[.55rem] text-[.88rem] font-[720] leading-[1.45] text-ink hover:text-accent"
                href="#implementation"
                lang={language}
              >
                <ArrowDown size={16} aria-hidden="true" />
                {copy.work}
              </a>
              {locale !== 'en' && locale !== 'fa' && (
                <p className="case-language text-[.81rem] text-muted [&_a]:underline [&_a]:underline-offset-[.2em]" lang="en" dir="ltr">
                  <Link href={projectPath('fa', project.id)}>{copy.language}</Link>
                </p>
              )}
            </div>

            {shots.length > 0 && <ProjectGallery key={project.id} shots={shots} language={language} />}
          </div>

          <div
            className="case-body grid grid-cols-1 gap-[clamp(1.5rem,5vw,5rem)] py-[clamp(2.5rem,6vw,5.5rem)] min-[861px]:grid-cols-[minmax(10rem,.45fr)_minmax(0,1.55fr)]"
            lang={language}
            dir={language === 'fa' ? 'rtl' : 'ltr'}
          >
            <aside className="case-rail min-w-0">
              <nav
                className="case-index sticky top-24 grid border-t border-line max-[860px]:static max-[860px]:grid-cols-[repeat(auto-fit,minmax(min(100%,12rem),1fr))] max-[860px]:gap-x-[.65rem] [&_a]:flex [&_a]:items-center [&_a]:justify-between [&_a]:gap-[.65rem] [&_a]:border-b [&_a]:border-line [&_a]:px-[.35rem] [&_a]:py-[.9rem] [&_a]:text-[.86rem] [&_a]:font-[680] [&_a]:text-muted hover:[&_a]:text-ink [&_a_svg]:shrink-0 [&_a_svg]:text-accent"
                aria-label={copy.contents}
              >
                {sections.map(({id, label}) => (
                  <a href={`#${id}`} key={id}>
                    {label}
                    <ArrowDown size={15} aria-hidden="true" />
                  </a>
                ))}
                <a href="#tools">
                  {copy.tools}
                  <ArrowDown size={15} aria-hidden="true" />
                </a>
              </nav>
            </aside>

            <div className="case-sections grid gap-[clamp(2.3rem,5vw,4.5rem)]">
              {sections.map(({id, label, Icon, entries}) => (
                <section className="case-section scroll-mt-[5.6rem]" aria-labelledby={`${id}-title`} id={id} key={id}>
                  <h2
                    id={`${id}-title`}
                    className="mb-4 flex items-center gap-[.68rem] font-sans text-[clamp(1.26rem,2.1vw,1.8rem)] font-[740] leading-[1.35] tracking-normal [&_svg]:shrink-0 [&_svg]:text-accent"
                  >
                    <Icon size={20} aria-hidden="true" />
                    {label}
                  </h2>
                  {entries.length ? (
                    <ul
                      className={cn(
                        'case-entries m-0 grid list-none gap-3 p-0',
                        id === 'architecture' && 'grid-cols-[repeat(auto-fit,minmax(min(100%,14rem),1fr))]',
                      )}
                      data-kind={id}
                    >
                      {entries.map(([heading, description]) => (
                        <li key={heading}>
                          <h3 className="mb-[.45rem] text-base font-[750] leading-[1.5]">{heading}</h3>
                          <p className="max-w-[70ch] leading-[1.8] text-muted">{description}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="case-pending m-0 rounded-[.6rem] border border-dashed border-line px-4 py-[.8rem] text-[.87rem] text-muted">
                      {copy.pending}
                    </p>
                  )}
                </section>
              ))}
              <section className="case-section scroll-mt-[5.6rem]" id="tools" aria-labelledby="tools-title">
                <h2
                  id="tools-title"
                  className="mb-4 flex items-center gap-[.68rem] font-sans text-[clamp(1.26rem,2.1vw,1.8rem)] font-[740] leading-[1.35] tracking-normal [&_svg]:shrink-0 [&_svg]:text-accent"
                >
                  <Braces size={20} aria-hidden="true" />
                  {copy.tools}
                </h2>
                <ul className="case-tools m-0 flex list-none flex-wrap gap-2 p-0">
                  {study.tools.map((tool) => (
                    <li
                      key={tool}
                      className="rounded-[.45rem] border border-[var(--case-border)] px-[.8rem] py-[.45rem] text-[.82rem] text-ink"
                    >
                      <bdi>{tool}</bdi>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>

          <footer className="case-foot flex flex-wrap items-center justify-between gap-4 border-t border-line py-[1.6rem_clamp(2.8rem,6vw,5rem)]">
            <Link
              href={`/${locale}#work`}
              className="case-back inline-flex w-fit items-center gap-[.55rem] text-[.88rem] font-[720] leading-[1.45] text-muted hover:text-accent"
              prefetch={false}
            >
              <ArrowLeft className="directional" size={17} aria-hidden="true" />
              <span lang={language}>{copy.back}</span>
            </Link>
            <Link
              href={projectPath(locale, next.id)}
              className="case-next flex min-w-[min(100%,17rem)] items-center justify-between gap-[1.1rem] rounded-[.8rem] border border-[var(--case-border)] bg-panel px-[1.15rem] py-[.9rem] hover:border-accent"
            >
              <span>
                <small className="mb-1 block text-[.75rem] text-muted" lang={language}>
                  {copy.next}
                </small>
                <strong className="block">{t(`projects.items.${next.titleKey}`)}</strong>
              </span>
              <ArrowRight className="directional shrink-0 text-accent" size={20} aria-hidden="true" />
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}
