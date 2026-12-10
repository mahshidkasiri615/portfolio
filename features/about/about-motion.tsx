'use client';

import {useEffect} from 'react';

export function AboutMotion() {
  useEffect(() => {
    const section = document.getElementById('about');
    if (!section) return;

    const paragraphs = Array.from(section.querySelectorAll<HTMLElement>('.about-copy p'));
    const revealElements = section.querySelectorAll<HTMLElement>('[data-about-reveal]');
    const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
    let focused: HTMLElement | null = null;
    let visible = false;
    let frame = 0;

    function updateFocus() {
      frame = 0;
      const height = window.innerHeight;
      const midpoint = height * 0.42;
      let closest: HTMLElement | null = null;
      let distance = Infinity;

      for (const paragraph of paragraphs) {
        const bounds = paragraph.getBoundingClientRect();
        if (bounds.bottom < height * 0.12 || bounds.top > height * 0.88) continue;
        const offset = Math.abs(bounds.top + bounds.height * 0.35 - midpoint);
        if (offset >= distance) continue;

        distance = offset;
        closest = paragraph;
      }

      if (closest === focused) return;
      focused?.removeAttribute('data-focus');
      closest?.setAttribute('data-focus', 'true');
      focused = closest;
    }

    function scheduleFocus() {
      if (visible && !frame) frame = requestAnimationFrame(updateFocus);
    }

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) {
        scheduleFocus();
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        focused?.removeAttribute('data-focus');
        focused = null;
      }
    });
    visibility.observe(section);

    const reveal = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute('data-visible', 'true');
          reveal.unobserve(entry.target);
        }
      },
      {threshold: 0.18, rootMargin: '0px 0px -8% 0px'},
    );

    for (const element of revealElements) {
      if (motionPreference.matches) element.dataset.visible = 'true';
      else reveal.observe(element);
    }

    window.addEventListener('scroll', scheduleFocus, {passive: true});
    window.addEventListener('resize', scheduleFocus);
    return () => {
      window.removeEventListener('scroll', scheduleFocus);
      window.removeEventListener('resize', scheduleFocus);
      visibility.disconnect();
      reveal.disconnect();
      cancelAnimationFrame(frame);
      focused?.removeAttribute('data-focus');
    };
  }, []);

  return null;
}
