import {BookOpen} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {cn} from '@/shared/cn';
import {SectionHeading} from '@/shared/section-heading';
import {formatMonthYear, formatYear} from './dates';

const career = [
  {key: 'lyndom', start: '2025-09'},
  {key: 'touba', start: '2025-02', end: '2025-09'},
] as const;

export async function ExperienceSection({locale}: {locale: Locale}) {
  const t = await getTranslations();
  const month = (value: string) => formatMonthYear(value, locale);
  const year = (value: number) => formatYear(value, locale);
  return (
    <section id="experience" aria-labelledby="career-title" className="wrap section-block section-rule">
      <SectionHeading id="career-title" title={t('careerTitle')} />
      <ol className="m-0 list-none p-0">
        {career.map(({key, start, ...period}, index, list) => (
          <li
            key={key}
            data-reveal
            className="relative max-md:border-s max-md:border-line max-md:ps-5 md:grid md:grid-cols-[minmax(10rem,1fr)_minmax(0,3fr)]"
          >
            <div className="pt-1 pe-5 text-[.82rem] font-semibold leading-[1.65] text-accent max-md:mb-1.5 max-md:p-0">
              <time dateTime={start}>{month(start)}</time>
              <span aria-hidden="true"> – </span>
              {'end' in period ? (
                <time dateTime={period.end}>{month(period.end)}</time>
              ) : (
                t('portfolio.present')
              )}
            </div>
            <article
              className={cn(
                'relative border-s border-line ps-[clamp(1.25rem,4vw,3.5rem)] pb-[clamp(2.3rem,5vw,4.25rem)] max-md:static max-md:border-0 max-md:ps-0',
                index === list.length - 1 && 'pb-4',
                'before:absolute before:start-[-.34rem] before:top-[.55rem] before:block before:size-[.62rem] before:rounded-full before:border before:border-accent before:bg-bg max-md:before:hidden',
                index === 0 && 'before:bg-accent before:shadow-[0_0_0_.25rem_var(--bg)]',
              )}
            >
              <p className="mb-1.5 text-[.78rem] font-semibold text-accent">{t(`portfolio.${key}.company`)}</p>
              <h3 className="mb-2.5 text-[clamp(1.2rem,2.2vw,1.65rem)] font-semibold leading-[1.38] lang-fa:font-semibold">
                {t(`portfolio.${key}.role`)}
              </h3>
              <p className="max-w-[69ch] text-muted">{t(`portfolio.${key}.summary`)}</p>
              <ul className="mt-4 mb-0 grid list-disc gap-[.55rem] ps-5 leading-[1.65] marker:text-accent">
                {(t.raw(`portfolio.${key}.highlights`) as string[]).map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>
          </li>
        ))}
      </ol>
      <aside
        className="mt-9 grid grid-cols-[auto_1fr_auto] items-start gap-4 rounded-[.85rem] border border-line bg-panel p-[clamp(1.1rem,3vw,2rem)] max-md:grid-cols-[auto_minmax(0,1fr)]"
        data-reveal
      >
        <BookOpen size={23} aria-hidden="true" className="text-accent" />
        <div>
          <h3 className="mb-1">{t('portfolio.education')}</h3>
          <p className="text-muted">{t('portfolio.degree')}</p>
          <p className="text-muted">
            {t('portfolio.university')}{' '}
            <span className="ms-2 inline-block text-accent">
              <time dateTime="2021">{year(2021)}</time> – <time dateTime="2025">{year(2025)}</time>
            </span>
          </p>
        </div>
        <p className="self-center max-md:col-start-2">{t('portfolio.english')}</p>
      </aside>
    </section>
  );
}
