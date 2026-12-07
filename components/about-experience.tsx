'use client';

import {useEffect, useRef, type ReactNode} from 'react';

type Props = {
  label: string;
  title1: string;
  title2: string;
  paragraphs: ReactNode[];
};

export function AboutExperience({label, title1, title2, paragraphs}: Props) {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    const reduce = matchMedia('(prefers-reduced-motion: reduce)');
    const copy = [...root.querySelectorAll<HTMLElement>('.about-copy p')];
    const reveal = [...root.querySelectorAll<HTMLElement>('[data-about-reveal]')];

    const markFocus = () => {
      if (!copy.length) return;
      const mid = innerHeight * 0.42;
      let best: HTMLElement | null = null;
      let bestDist = Infinity;
      for (const node of copy) {
        const rect = node.getBoundingClientRect();
        if (rect.bottom < innerHeight * 0.12 || rect.top > innerHeight * 0.88) continue;
        const center = rect.top + rect.height * 0.35;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = node;
        }
      }
      copy.forEach((node) => node.toggleAttribute('data-focus', node === best));
    };

    let revealObserver: IntersectionObserver | undefined;
    if (!reduce.matches) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            (entry.target as HTMLElement).dataset.visible = 'true';
            revealObserver?.unobserve(entry.target);
          }
        },
        {threshold: 0.18, rootMargin: '0px 0px -8% 0px'},
      );
      reveal.forEach((node) => revealObserver?.observe(node));
    } else {
      reveal.forEach((node) => {
        node.dataset.visible = 'true';
      });
    }

    markFocus();
    window.addEventListener('scroll', markFocus, {passive: true});
    window.addEventListener('resize', markFocus);
    return () => {
      window.removeEventListener('scroll', markFocus);
      window.removeEventListener('resize', markFocus);
      revealObserver?.disconnect();
    };
  }, []);

  return (
    <section
      id="about"
      ref={section}
      className="about wrap section-rule"
      aria-labelledby="about-title"
    >
      <div className="about-stage">
        <header className="about-identity">
          <p className="kicker about-kicker" data-about-reveal data-about-step="1">
            <span />
            {label}
          </p>
          <h2 id="about-title" className="about-title">
            <span className="about-title-line" data-about-reveal data-about-step="2">
              <span className="about-title-mask">{title1}</span>
            </span>
            <span className="about-title-line about-title-accent" data-about-reveal data-about-step="3">
              <span className="about-title-mask">{title2}</span>
            </span>
          </h2>
        </header>

        <div className="about-copy">
          {paragraphs.map((paragraph, index) => (
            <p key={index} data-about-reveal data-about-step={String(4 + index)}>
              {paragraph}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}
