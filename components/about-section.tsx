import {getTranslations} from 'next-intl/server';
import {AboutExperience} from './about-experience';

const PARAGRAPH_KEYS = ['aboutP1', 'aboutP2', 'aboutP3'] as const;

export async function AboutSection() {
  const t = await getTranslations();

  return (
    <AboutExperience
      label={t('aboutLabel')}
      title1={t('aboutTitle1')}
      title2={t('aboutTitle2')}
      paragraphs={PARAGRAPH_KEYS.map((key) =>
        t.rich(key, {
          em: (chunks) => <strong className="about-em">{chunks}</strong>,
        }),
      )}
    />
  );
}
