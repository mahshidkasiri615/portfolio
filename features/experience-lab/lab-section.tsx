import {getTranslations} from 'next-intl/server';
import type {Locale} from '@/i18n/routing';
import {SectionHeading} from '@/shared/section-heading';
import {SkillShowcase} from './skill-showcase';

export async function LabSection({locale}: {locale: Locale}) {
  const t = await getTranslations();
  return (
    <section id="lab" className="wrap section-block section-rule" aria-labelledby="lab-title">
      <span id="playground" className="demo-anchor" aria-hidden="true" />
      <SectionHeading id="lab-title" title={t('labTitle')} />
      <SkillShowcase locale={locale} />
    </section>
  );
}
