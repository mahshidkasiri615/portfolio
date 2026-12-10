'use client';

import {useEffect, useRef, useState, type ReactNode} from 'react';

type Props = {
  label: string;
  links: {id: string; label: string}[];
  className?: string;
  onNavigate?: () => void;
  children?: ReactNode;
};

export function SectionNavigation({label, links, className, onNavigate, children}: Props) {
  const nav = useRef<HTMLElement>(null);
  const [active, setActive] = useState<string>();

  useEffect(() => {
    const header = nav.current?.closest('header') ?? document.querySelector('header');
    const sections = [...document.querySelectorAll<HTMLElement>('main section[id], main footer[id]')];
    let frame = 0;

    function update() {
      frame = 0;
      const threshold = (header?.getBoundingClientRect().bottom ?? 0) + 44;
      const section = sections.findLast((item) => item.getBoundingClientRect().top <= threshold);
      setActive(section?.id);
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    update();
    const size = new ResizeObserver(schedule);
    size.observe(document.body);
    if (header) size.observe(header);
    window.addEventListener('scroll', schedule, {passive: true});
    return () => {
      cancelAnimationFrame(frame);
      size.disconnect();
      window.removeEventListener('scroll', schedule);
    };
  }, []);

  return (
    <nav ref={nav} className={className ? `section-nav ${className}` : 'section-nav'} aria-label={label}>
      {links.map((link) => (
        <a
          key={link.id}
          href={`#${link.id}`}
          aria-current={active === link.id ? 'location' : undefined}
          onClick={onNavigate}
        >
          {link.label}
        </a>
      ))}
      {children}
    </nav>
  );
}
