import {getTranslations, setRequestLocale} from 'next-intl/server';
import {hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {ArrowDown, ArrowDownRight, ArrowUpRight, BookOpen, Braces, Layers3, RotateCcw, UsersRound, Wrench} from 'lucide-react';
import {isRTL, locales, type Locale} from '@/i18n/routing';
import {languages} from '@/lib/site';
import {LanguagePicker} from '@/components/language-picker';
import {MobileNav} from '@/components/mobile-nav';
import {SectionNavigation} from '@/components/section-navigation';
import {ThemeToggle} from '@/components/theme-toggle';
import {ScrollEffects} from '@/components/scroll-effects';
import {NarrativeOverlay} from '@/components/narrative/narrative-overlay';
import {HeroCables} from '@/components/narrative/hero-cables';
import {ContactSection} from '@/components/contact-section';
import {AboutSection} from '@/components/about-section';
import {SelectedProjectsSection} from '@/components/projects/selected-projects';
import {SkillShowcase} from '@/components/skill-showcase';
import {formatMonthYear, formatYear} from '@/lib/dates';
import {portfolioProjects} from '@/lib/projects';

const career = [
  {key:'lyndom', start:'2025-09'},
  {key:'touba', start:'2025-02', end:'2025-09'},
] as const;

const skillGroups = [
  {key:'frameworks', icon:Layers3, tools:['React','Next.js','Angular','Tailwind CSS','Bootstrap','MUI']},
  {key:'core', icon:Braces, tools:['HTML5','CSS3','JavaScript','TypeScript','Java SE 8']},
  {key:'practice', icon:Wrench, tools:['React Hook Form','Formik','Zod','REST API','Git','Regex','Figma','HyperFormula','Web Workers']},
  {key:'team', icon:UsersRound},
] as const;

export default async function Portfolio({params}:{params:Promise<{locale:string}>}) {
  const {locale}=await params;
  if(!hasLocale(locales,locale)) notFound();
  setRequestLocale(locale);
  const t=await getTranslations();
  const message=(key:string)=>t(key);
  const pick=(keys:string[])=>Object.fromEntries(keys.map(key=>[key,message(key)]));
  const demoLabels=pick('filter sort item empty reset compact wide stage1 stage2 approved'.split(' '));
  const projectTitles=Object.fromEntries(
    portfolioProjects.map((project)=>[project.titleKey,t(`projects.items.${project.titleKey}`)]),
  );
  const month=(value:string)=>formatMonthYear(value,locale);
  const year=(value:number)=>formatYear(value,locale);
  const jsonLd={'@context':'https://schema.org','@type':'ProfilePage',url:languages[locale],inLanguage:locale,mainEntity:{'@type':'Person',name:t('name'),jobTitle:t('role'),description:t('aboutText')}};
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd).replace(/</g,'\\u003c')}}/>
    <a className="skip-link" href="#main">{t('skip')}</a>
    <div id="top"/>
    <header className="site-header">
      <div className="wrap nav-shell">
        <a href="#top" className="nav-brand" aria-label={`${t('home')} · ${t('name')}`}>
          <span className="monogram" dir="ltr" aria-hidden="true">MK</span>
          <span className="nav-brand-name">{t('name')}</span>
        </a>
        <div className="nav-desktop">
          <SectionNavigation label={t('home')} links={[
            {id:'work', label:t('work')},
            {id:'experience', label:t('experience')},
            {id:'skills', label:t('portfolio.skills')},
            {id:'lab', label:t('lab')},
          ]}/>
          <div className="nav-controls">
            <div className="nav-preferences"><LanguagePicker locale={locale as Locale} label={t('language')}/><ThemeToggle label={t('darkTheme')}/></div>
            <a href="#contact" className="nav-contact"><span>{t('contact')}</span><ArrowUpRight className="directional" size={16} aria-hidden="true"/></a>
          </div>
        </div>
        <MobileNav
          locale={locale as Locale}
          labels={{menu:t('menu'), closeMenu:t('closeMenu'), home:t('home'), language:t('language'), darkTheme:t('darkTheme'), contact:t('contact')}}
          links={[
            {id:'work', label:t('work')},
            {id:'experience', label:t('experience')},
            {id:'skills', label:t('portfolio.skills')},
            {id:'lab', label:t('lab')},
          ]}
        />
      </div>
    </header>
    <main id="main">
      <NarrativeOverlay/>
      <section className="hero wrap" aria-labelledby="hero-title">
        <div className="hero-copy">
          <div className="hero-identity entrance"><span/>{t('name')}</div>
          <p className="role entrance">{t('role')}</p>
          <h1 id="hero-title" className="entrance">{t('hero1')} <em>{t('hero2')}</em></h1>
          <p className="hero-description entrance">{t('heroText')}</p>
          <div className="hero-actions entrance"><a className="primary" href="#work">{t('workAction')}<ArrowDownRight className="directional" size={17}/></a><a className="text-action" href="#contact">{t('contactAction')}<ArrowUpRight className="directional" size={16}/></a></div>
        </div>
        <figure className="hero-figure">
          <HeroCables/>
          <figcaption>
            <strong>{t('wireSlogan')}</strong>
            <span>{t('wireDragHint')}</span>
            <span className="hero-wire-reset">
              <RotateCcw size={11} aria-hidden="true"/>
              <span className="hero-wire-reset-mouse">{t('wireMouseResetHint')}</span>
              <span className="hero-wire-reset-touch">{t('wireTouchResetHint')}</span>
            </span>
          </figcaption>
        </figure>
        <a className="scroll-link" href="#about"><ArrowDown size={15}/><span>{t('scroll')}</span></a>
      </section>
      <AboutSection/>
      <SelectedProjectsSection
        title={t('workTitle')}
        titles={projectTitles}
        locale={locale}
        rtl={isRTL(locale as Locale)}
      />
      <section id="experience" aria-labelledby="career-title" className="wrap section-block section-rule">
        <SectionHeading id="career-title" title={t('careerTitle')}/>
        <ol className="timeline">
          {career.map(({key,start,...period})=><li key={key} data-reveal>
            <div className="timeline-date"><time dateTime={start}>{month(start)}</time><span aria-hidden="true"> – </span>{'end' in period?<time dateTime={period.end}>{month(period.end)}</time>:t('portfolio.present')}</div>
            <article className="timeline-entry">
              <p className="career-company">{t(`portfolio.${key}.company`)}</p>
              <h3>{t(`portfolio.${key}.role`)}</h3>
              <p>{t(`portfolio.${key}.summary`)}</p>
              <ul className="feature-list">{(t.raw(`portfolio.${key}.highlights`) as string[]).map(item=><li key={item}>{item}</li>)}</ul>
            </article>
          </li>)}
        </ol>
        <aside className="education" data-reveal>
          <BookOpen size={23} aria-hidden="true"/>
          <div><h3>{t('portfolio.education')}</h3><p>{t('portfolio.degree')}</p><p>{t('portfolio.university')} <span className="education-years"><time dateTime="2021">{year(2021)}</time> – <time dateTime="2025">{year(2025)}</time></span></p></div>
          <p className="education-language">{t('portfolio.english')}</p>
        </aside>
      </section>
      <section id="skills" aria-labelledby="skills-title" className="wrap section-block section-rule">
        <SectionHeading id="skills-title" title={t('portfolio.skills')}/>
        <div className="skill-composition" data-reveal>
          {skillGroups.map(({key,icon:Icon,...group})=><article className="skill-panel" data-group={key} key={key}>
            <h3 className="skill-category">
              <span className="skill-category-icon"><Icon size={19} strokeWidth={1.5} aria-hidden="true"/></span>
              {t(`portfolio.skillGroups.${key}.title`)}
            </h3>
            <p>{t(`portfolio.skillGroups.${key}.description`)}</p>
            {key==='frameworks' && <div className="skill-interface-art" aria-hidden="true"><i/><i/><i/></div>}
            {'tools' in group && <ul className="skill-tools" role="list">{group.tools.map(tool=><li key={tool}><bdi>{tool}</bdi></li>)}</ul>}
          </article>)}
        </div>
      </section>
      <section id="lab" className="wrap section-block section-rule" aria-labelledby="lab-title">
        <span id="playground" className="demo-anchor" aria-hidden="true"/>
        <SectionHeading id="lab-title" title={t('labTitle')}/>
        <SkillShowcase locale={locale} rtl={isRTL(locale)} labels={{...demoLabels,...t.raw('showcase')}}/>
      </section>
      <ContactSection/>
    </main>
    <ScrollEffects/>
  </>;
}

function SectionHeading({id,title,description}:{id?:string;title:string;description?:string}) {
  return <div className="section-heading" data-reveal data-solo={!description||undefined}><h2 id={id}>{title}</h2>{description?<p>{description}</p>:null}</div>;
}
