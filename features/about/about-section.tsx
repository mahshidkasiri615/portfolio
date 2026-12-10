import {getTranslations} from 'next-intl/server';
import {AboutMotion} from './about-motion';

const paragraphKeys = ['aboutP1', 'aboutP2', 'aboutP3'] as const;

export async function AboutSection() {
  const t = await getTranslations();

  return (
    <section
      id="about"
      className="wrap section-rule relative isolate py-[clamp(4.8rem,10vw,9.5rem)] before:pointer-events-none before:absolute before:-z-10 before:start-[-8%] before:top-[12%] before:size-[min(42vw,28rem)] before:rounded-full before:bg-[radial-gradient(circle,var(--theme-light,#E3BF9114)_var(--theme-dark,#E3BF9110),transparent_68%)]"
      aria-labelledby="about-title"
    >
      <AboutMotion />
      <div className="grid grid-cols-1 items-start gap-[clamp(1.5rem,3vw,2.75rem)] max-[920px]:gap-[1.9rem] min-[921px]:grid-cols-[minmax(0,.36fr)_minmax(0,.64fr)]">
        <header className="min-w-0 pb-6 [container-type:inline-size] [container-name:about-id] max-[920px]:static max-[920px]:max-w-none min-[921px]:sticky min-[921px]:top-[calc(var(--nav-offset)+.6rem)]">
          <p className="kicker mb-[1.35rem]" data-about-reveal data-about-step="1">
            <span />
            {t('aboutLabel')}
          </p>
          <h2
            id="about-title"
            className="m-0 grid w-full gap-[.24em] overflow-visible font-display text-[clamp(1.45rem,8.2cqi,2.55rem)] font-medium leading-[1.32] tracking-[-.025em] max-[920px]:w-full max-[920px]:max-w-full max-[920px]:text-[clamp(1.45rem,5.6vw,2.4rem)] [:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:text-[clamp(1.4rem,8.5cqi,2.4rem)] [:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:tracking-normal [:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:leading-[1.38] [:lang(fa)_&]:font-medium"
          >
            <span
              className="about-title-line block max-w-full overflow-visible whitespace-nowrap max-[920px]:whitespace-normal max-[920px]:text-balance"
              data-about-reveal
              data-about-step="2"
            >
              <span className="about-title-mask">{t('aboutTitle1')}</span>
            </span>
            <span
              className="about-title-line block max-w-full overflow-visible whitespace-nowrap font-medium text-accent max-[920px]:whitespace-normal max-[920px]:text-balance"
              data-about-reveal
              data-about-step="3"
            >
              <span className="about-title-mask">{t('aboutTitle2')}</span>
            </span>
          </h2>
        </header>

        <div className="about-copy grid w-full max-w-none gap-[1.45rem] py-[.35rem_1rem] max-[680px]:max-w-none max-[680px]:gap-5">
          {paragraphKeys.map((key, index) => (
            <p
              key={key}
              data-about-reveal
              data-about-step={String(4 + index)}
              className="m-0 text-[clamp(1.05rem,1.35vw,1.2rem)] leading-[1.9] text-[color-mix(in_oklab,var(--muted)_88%,var(--ink))] transition-[color,opacity] duration-[450ms] ease-in-out max-[680px]:text-[clamp(1.02rem,3.8vw,1.12rem)] max-[680px]:leading-[1.85] [:lang(fa)_&]:text-[clamp(1.08rem,1.4vw,1.22rem)] [:lang(fa)_&]:leading-[2]"
            >
              {t.rich(key, {
                em: (chunks) => (
                  <strong className="font-[650] text-[color-mix(in_oklab,var(--accent)_72%,var(--ink))]">
                    {chunks}
                  </strong>
                ),
              })}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
