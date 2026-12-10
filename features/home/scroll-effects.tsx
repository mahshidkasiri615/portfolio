'use client';

import {useEffect} from 'react';
import 'lenis/dist/lenis.css';
import {takeLocaleScroll} from '@/features/navigation/locale-scroll';

function restoreWindowScroll(y: number) {
  window.scrollTo({top: y, left: 0, behavior: 'instant'});
}

export function ScrollEffects() {
  useEffect(() => {
    const saved = takeLocaleScroll();
    if (saved != null) {
      restoreWindowScroll(saved);
      requestAnimationFrame(() => restoreWindowScroll(saved));
    }

    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let dispose: (() => void) | undefined;
    let run = 0;

    async function setup() {
      const current = ++run;
      dispose?.();
      if (preference.matches) {
        if (saved != null) restoreWindowScroll(saved);
        return;
      }
      const [{gsap}, {ScrollTrigger}, {default: Lenis}] = await Promise.all([
        import('gsap'),
        import('gsap/ScrollTrigger'),
        import('lenis'),
      ]);
      if (current !== run) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = matchMedia('(pointer:fine)').matches
        ? new Lenis({
            autoRaf: true,
            smoothWheel: true,
            lerp: 0.1,
            wheelMultiplier: 1,
          })
        : null;
      if (saved != null) {
        restoreWindowScroll(saved);
        lenis?.scrollTo(saved, {immediate: true});
      }
      lenis?.on('scroll', ScrollTrigger.update);
      const context = gsap.context(() => {
        gsap.utils
          .toArray<HTMLElement>('[data-reveal]')
          .filter((node) => node.getBoundingClientRect().top > innerHeight)
          .forEach((node) => {
            gsap.from(node, {
              y: 22,
              opacity: 0,
              duration: 0.78,
              ease: 'power3.out',
              scrollTrigger: {trigger: node, start: 'top 92%', once: true},
              clearProps: 'transform,opacity',
            });
          });
        gsap.to('.hero-visual', {
          y: 42,
          scrollTrigger: {
            trigger: '.hero',
            scrub: true,
            start: 'top top',
            end: 'bottom top',
          },
        });
      });
      dispose = () => {
        context.revert();
        lenis?.destroy();
      };
    }

    void setup();
    preference.addEventListener('change', setup);
    return () => {
      run++;
      dispose?.();
      preference.removeEventListener('change', setup);
    };
  }, []);

  return null;
}
