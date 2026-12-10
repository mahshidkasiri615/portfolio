import {Braces, Layers3, UsersRound, Wrench} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {cn} from '@/shared/cn';
import {SectionHeading} from '@/shared/section-heading';

const skillGroups = [
  {
    key: 'frameworks',
    icon: Layers3,
    tools: ['React', 'Next.js', 'Angular', 'Tailwind CSS', 'Bootstrap', 'MUI'],
  },
  {key: 'core', icon: Braces, tools: ['HTML5', 'CSS3', 'JavaScript', 'TypeScript', 'Java SE 8']},
  {
    key: 'practice',
    icon: Wrench,
    tools: [
      'React Hook Form',
      'Formik',
      'Zod',
      'REST API',
      'Git',
      'Regex',
      'Figma',
      'HyperFormula',
      'Web Workers',
    ],
  },
  {key: 'team', icon: UsersRound},
] as const;

const panelBase =
  'flex min-w-0 flex-col items-start rounded-2xl border border-line bg-panel p-[clamp(1.05rem,2.1vw,1.85rem)]';

export async function SkillsSection() {
  const t = await getTranslations();
  return (
    <section id="skills" aria-labelledby="skills-title" className="wrap section-block section-rule">
      <SectionHeading id="skills-title" title={t('portfolio.skills')} />
      <div
        className="grid grid-cols-1 gap-[clamp(.65rem,1.4vw,1.15rem)] max-[740px]:grid-cols-1 min-[741px]:grid-cols-[minmax(0,1.04fr)_minmax(0,1fr)] min-[741px]:[grid-template-areas:'frameworks_core'_'frameworks_practice'_'team_team']"
        data-reveal
      >
        {skillGroups.map(({key, icon: Icon, ...group}) => (
          <article
            className={cn(
              panelBase,
              key === 'frameworks' && 'min-[741px]:[grid-area:frameworks]',
              key === 'core' && 'min-[741px]:[grid-area:core]',
              key === 'practice' && 'min-[741px]:[grid-area:practice]',
              key === 'team' &&
                'min-[741px]:[grid-area:team] grid items-center gap-2 gap-x-[1.4rem] border-s-[color-mix(in_oklab,var(--accent)_56%,var(--line))] py-[clamp(.85rem,1.5vw,1.3rem)] max-[740px]:grid-cols-1 min-[741px]:grid-cols-[minmax(0,1fr)_minmax(0,1.8fr)]',
            )}
            data-group={key}
            key={key}
          >
            <h3 className="flex items-center gap-[.65rem] font-sans text-[clamp(1.03rem,1.6vw,1.36rem)] font-bold leading-[1.4] [overflow-wrap:anywhere]">
              <span
                className={cn(
                  'grid aspect-square w-8 shrink-0 place-items-center',
                  key === 'frameworks' ? 'text-[#f0c797]' : 'text-accent',
                )}
              >
                <Icon size={19} strokeWidth={1.5} aria-hidden="true" />
              </span>
              {t(`portfolio.skillGroups.${key}.title`)}
            </h3>
            <p
              className={cn(
                'mt-[.45rem] max-w-[65ch] text-[.86rem] leading-[1.75]',
                key === 'frameworks' ? 'text-[#dacbdf]' : 'text-muted',
                key === 'team' && 'm-0',
              )}
            >
              {t(`portfolio.skillGroups.${key}.description`)}
            </p>
            {key === 'frameworks' && (
              <div className="skill-interface-art" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            )}
            {'tools' in group && (
              <ul
                className={cn(
                  'mt-[.65rem] mb-0 grid w-full list-none grid-cols-3 gap-y-[.35rem] gap-x-[clamp(.55rem,1.4vw,1.25rem)] p-0 max-[380px]:grid-cols-2',
                  key === 'practice' && 'max-[520px]:grid-cols-2',
                )}
                role="list"
              >
                {group.tools.map((tool) => (
                  <li
                    key={tool}
                    className={cn(
                      'border-b py-[.45rem] pb-[.38rem] text-[.81rem] font-[650] [overflow-wrap:anywhere]',
                      key === 'frameworks' ? 'border-[#fff2e32e]' : 'border-line',
                    )}
                  >
                    <bdi>{tool}</bdi>
                  </li>
                ))}
              </ul>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
