import {ArrowDown, ArrowDownRight, ArrowUpRight, RotateCcw} from 'lucide-react';
import {getTranslations} from 'next-intl/server';
import {HeroCables} from './hero-cables';

export async function HeroSection() {
  const t = await getTranslations();

  return (
    <section
      className="hero wrap relative grid min-h-[min(760px,calc(100svh-78px))] items-center py-[5.4rem_6.8rem] max-[920px]:min-h-[min(720px,calc(100svh-78px))] max-[680px]:min-h-0 max-[680px]:py-[2rem_4.4rem]"
      aria-labelledby="hero-title"
    >
      <div className="hero-copy relative z-3 w-[min(64%,870px)] pointer-events-none bg-[linear-gradient(to_right,color-mix(in_oklab,var(--bg)_90%,transparent)_0%,color-mix(in_oklab,var(--bg)_55%,transparent)_58%,transparent_100%)] pe-4 -me-4 max-[920px]:w-[69%] max-[680px]:w-full rtl:bg-[linear-gradient(to_left,color-mix(in_oklab,var(--bg)_90%,transparent)_0%,color-mix(in_oklab,var(--bg)_55%,transparent)_58%,transparent_100%)] [&_a]:pointer-events-auto">
        <div className="hero-identity entrance flex items-center gap-[.65rem] text-[.72rem] font-[750] leading-[1.5] tracking-[.15em] text-accent uppercase">
          <span className="size-[.43rem] shrink-0 rounded-full bg-accent" />
          {t('name')}
        </div>
        <p className="role entrance my-[.28rem_1.6rem] text-[.78rem] font-semibold text-muted max-[680px]:mb-[.85rem]">
          {t('role')}
        </p>
        <h1
          id="hero-title"
          className="entrance text-[clamp(2.45rem,5.2vw,5.1rem)] font-medium leading-[1.04] max-[680px]:text-[clamp(2.15rem,7vw,3.4rem)] [:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:text-[clamp(2rem,4vw,3.55rem)] [:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:font-medium max-[680px]:[:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:text-[clamp(1.8rem,6.2vw,2.85rem)] [:lang(fa)_&]:font-medium"
        >
          {t('hero1')}{' '}
          <em className="block font-medium not-italic text-accent [:is([lang=fa],[lang=ar],[lang=zh],[lang=ja])_&]:not-italic [:lang(fa)_&]:font-medium">
            {t('hero2')}
          </em>
        </h1>
        <p className="hero-description entrance my-[1.6rem_1.9rem] max-w-[34ch] text-[clamp(.95rem,1.35vw,1.15rem)] text-muted max-[680px]:my-[1.05rem_1.15rem] [:lang(fa)_&]:leading-[1.9]">
          {t('heroText')}
        </p>
        <div className="hero-actions entrance flex flex-wrap items-center gap-[1rem_1.7rem]">
          <a className="primary" href="#work">
            {t('workAction')}
            <ArrowDownRight className="directional" size={17} aria-hidden="true" />
          </a>
          <a
            className="inline-flex items-center gap-[.65rem] text-[.79rem] font-extrabold transition-colors duration-200 hover:text-accent"
            href="#contact"
          >
            {t('contactAction')}
            <ArrowUpRight className="directional" size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
      <figure className="hero-figure absolute end-[-3%] top-[2%] bottom-[6%] m-0 grid w-[55%] grid-rows-[minmax(0,1fr)_auto] max-[920px]:end-[-5%] max-[680px]:relative max-[680px]:inset-auto max-[680px]:row-start-2 max-[680px]:my-[.75rem_.85rem] max-[680px]:aspect-[1.12] max-[680px]:w-full">
        <link rel="preload" as="image" href="/cable-tangle.webp" />
        <HeroCables />
        <figcaption className="relative z-1 grid justify-items-center gap-[.2rem] px-4 text-center text-[.72rem] leading-[1.55] text-muted pointer-events-none translate-y-[clamp(-4.75rem,-5.4vw,-2rem)] max-[680px]:translate-y-[-.7rem]">
          <strong className="flex items-center gap-[.55rem] text-[clamp(.85rem,1.15vw,.95rem)] font-semibold leading-[1.4] text-accent">
            {t('wireSlogan')}
          </strong>
          <span className="max-w-[42ch]">{t('wireDragHint')}</span>
          <span className="hero-wire-reset inline-flex items-center gap-[.3rem] text-[.68rem]">
            <RotateCcw size={11} aria-hidden="true" className="shrink-0 text-accent" />
            <span className="hero-wire-reset-mouse">{t('wireMouseResetHint')}</span>
            <span className="hero-wire-reset-touch">{t('wireTouchResetHint')}</span>
          </span>
        </figcaption>
      </figure>
      <a
        className="scroll-link absolute bottom-6 start-0 flex items-center gap-[.65rem] text-[.72rem] font-semibold text-muted hover:text-ink max-[680px]:bottom-[.6rem] [&_svg]:size-8 [&_svg]:rounded-full [&_svg]:border [&_svg]:border-line [&_svg]:p-2"
        href="#about"
      >
        <ArrowDown size={15} aria-hidden="true" />
        <span>{t('scroll')}</span>
      </a>
    </section>
  );
}
