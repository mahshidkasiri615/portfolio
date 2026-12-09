'use client';

import {ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import {useRef, useState} from 'react';
import type {Locale} from '@/i18n/routing';
import {portfolioProjects, projectPath, projectTitleParts, type PortfolioProject} from '@/lib/projects';

const count = portfolioProjects.length;
const wrapIndex = (index: number) => (index + count) % count;
const slideEase = [.32, .72, .24, 1] as const;

function ProjectFrame({image}: Pick<PortfolioProject, 'image'>) {
  return (
    <span className="work-gallery-mount">
      <span className="work-gallery-pedestal" aria-hidden="true" />
      <span className="work-gallery-image">
        {image && (
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(max-width: 760px) 90vw, (max-width: 1152px) 44vw, 512px"
          />
        )}
      </span>
    </span>
  );
}

export function SelectedProjectsSection({
  title,
  titles,
  locale,
  rtl = false,
}: {
  title: string;
  titles: Record<string, string>;
  locale: Locale;
  rtl?: boolean;
}) {
  const [selection, setSelection] = useState({index: 0, direction: 1});
  const activeIndex = selection.index;
  const touchStart = useRef<{x: number; y: number} | null>(null);
  const reducedMotion = useReducedMotion();
  const step = (direction: 1 | -1) =>
    setSelection(({index}) => ({index: wrapIndex(index + direction), direction}));
  const goTo = (index: number) => setSelection((current) => {
    if (current.index === index) return current;
    const forward = wrapIndex(index - current.index);
    return {index, direction: forward <= count / 2 ? 1 : -1};
  });
  const previous = wrapIndex(activeIndex - 1);
  const next = wrapIndex(activeIndex + 1);
  const visibleIndices = [previous, activeIndex, next];
  const PrevIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;

  return (
    <section
      id="work"
      className="work-gallery wrap section-block section-rule"
      aria-labelledby="work-title"
      onKeyDown={(event) => {
        switch (event.key) {
          case 'ArrowLeft': step(rtl ? 1 : -1); break;
          case 'ArrowRight': step(rtl ? -1 : 1); break;
          case 'Home': goTo(0); break;
          case 'End': goTo(count - 1); break;
          default: return;
        }
        event.preventDefault();
      }}
    >
      <h2 id="work-title" className="work-gallery-title">{title}</h2>

      <div
        className="work-gallery-stage"
        data-enter-from={selection.direction * (rtl ? -1 : 1) > 0 ? 'right' : 'left'}
        onTouchStart={(event) => {
          if (event.touches.length !== 1) {
            touchStart.current = null;
            return;
          }
          const {clientX, clientY} = event.touches[0];
          touchStart.current = {x: clientX, y: clientY};
        }}
        onTouchCancel={() => { touchStart.current = null; }}
        onTouchEnd={(event) => {
          const start = touchStart.current;
          touchStart.current = null;
          if (!start) return;
          const {clientX, clientY} = event.changedTouches[0];
          const delta = clientX - start.x;
          if (Math.abs(delta) >= 44 && Math.abs(delta) > Math.abs(clientY - start.y)) {
            step((rtl ? delta > 0 : delta < 0) ? 1 : -1);
          }
        }}
      >
        <AnimatePresence initial={false} mode="popLayout">
          {visibleIndices.map((index) => {
            const project = portfolioProjects[index];
            const fullTitle = titles[project.titleKey];
            const [name, description] = projectTitleParts(fullTitle);
            const isActive = index === activeIndex;
            return (
              <motion.div
                key={project.id}
                className="work-gallery-slide"
                data-active={isActive}
                layout={!reducedMotion}
                initial={reducedMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                exit={reducedMotion ? undefined : {opacity: 0, transition: {duration: .16}}}
                transition={{
                  layout: {duration: .58, ease: slideEase},
                  opacity: {duration: reducedMotion ? 0 : .3, ease: 'easeOut'},
                }}
              >
                {isActive ? (
                  <figure className="work-gallery-active">
                    <ProjectFrame image={project.image} />
                    <figcaption className="work-gallery-name">
                      <Link className="work-gallery-detail" href={projectPath(locale, project.id)} prefetch={false} aria-label={fullTitle}>
                        <span className="work-gallery-detail-name">{name}<ArrowUpRight className="directional" size={16} aria-hidden="true"/></span>
                        {description && <span className="work-gallery-detail-description">{description}</span>}
                      </Link>
                    </figcaption>
                  </figure>
                ) : (
                  <button type="button" className="work-gallery-preview" aria-label={fullTitle} onClick={() => goTo(index)}>
                    <ProjectFrame image={project.image} />
                    <span className="work-gallery-preview-name">{name}</span>
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <span className="sr-only" aria-live="polite">{titles[portfolioProjects[activeIndex].titleKey]}</span>

      <div className="work-gallery-controls">
        <button type="button" className="work-gallery-nav" aria-label="Previous project" onClick={() => step(-1)}>
          <PrevIcon size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <div className="work-gallery-dots" role="group" aria-label={title}>
          {portfolioProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-pressed={index === activeIndex}
              aria-label={titles[project.titleKey]}
              className="work-gallery-dot"
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <button type="button" className="work-gallery-nav" aria-label="Next project" onClick={() => step(1)}>
          <NextIcon size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
