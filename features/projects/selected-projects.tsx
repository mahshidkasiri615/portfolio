'use client';

import {ArrowUpRight, ChevronLeft, ChevronRight} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import Image from 'next/image';
import Link from 'next/link';
import {useRef, useState} from 'react';
import type {Locale} from '@/i18n/routing';
import {cn} from '@/shared/cn';
import {portfolioProjects, projectPath, projectTitleParts, type PortfolioProject} from './projects';

const count = portfolioProjects.length;
const wrapIndex = (index: number) => (index + count) % count;
const slideEase = [0.32, 0.72, 0.24, 1] as const;

function ProjectFrame({image}: Pick<PortfolioProject, 'image'>) {
  return (
    <span className="work-gallery-mount relative isolate block min-w-0 pb-[clamp(1.6rem,3vw,2.45rem)]">
      <span className="work-gallery-pedestal" aria-hidden="true" />
      <span className="work-gallery-image relative block aspect-[16/10] rounded-[.65rem] transition-[border-color] duration-200 ease-in-out [&_img]:object-contain [&_img]:p-[.35rem]">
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
  const goTo = (index: number) =>
    setSelection((current) => {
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
      className="work-gallery wrap section-block section-rule py-[clamp(2.2rem,4.4vw,3.8rem)_clamp(2.2rem,4.4vw,3.6rem)]"
      aria-labelledby="work-title"
      onKeyDown={(event) => {
        switch (event.key) {
          case 'ArrowLeft':
            step(rtl ? 1 : -1);
            break;
          case 'ArrowRight':
            step(rtl ? -1 : 1);
            break;
          case 'Home':
            goTo(0);
            break;
          case 'End':
            goTo(count - 1);
            break;
          default:
            return;
        }
        event.preventDefault();
      }}
    >
      <h2
        id="work-title"
        className="work-gallery-title mb-[clamp(1.35rem,3vw,2.5rem)] text-[clamp(1.7rem,3vw,2.55rem)] font-medium leading-[1.24] tracking-normal [:lang(fa)_&]:font-medium"
      >
        {title}
      </h2>

      <div
        className="work-gallery-stage relative mx-auto grid max-w-[70rem] grid-cols-1 items-end gap-[clamp(1rem,3.2vw,3rem)] max-[760px]:max-w-[31rem] min-[761px]:grid-cols-[minmax(0,.66fr)_minmax(0,1.35fr)_minmax(0,.66fr)]"
        data-enter-from={selection.direction * (rtl ? -1 : 1) > 0 ? 'right' : 'left'}
        onTouchStart={(event) => {
          if (event.touches.length !== 1) {
            touchStart.current = null;
            return;
          }
          const {clientX, clientY} = event.touches[0];
          touchStart.current = {x: clientX, y: clientY};
        }}
        onTouchCancel={() => {
          touchStart.current = null;
        }}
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
                className={cn('work-gallery-slide', isActive && 'z-1', !isActive && 'max-[760px]:hidden')}
                data-active={isActive}
                layout={!reducedMotion}
                initial={reducedMotion ? false : {opacity: 0}}
                animate={{opacity: 1}}
                exit={reducedMotion ? undefined : {opacity: 0, transition: {duration: 0.16}}}
                transition={{
                  layout: {duration: 0.58, ease: slideEase},
                  opacity: {duration: reducedMotion ? 0 : 0.3, ease: 'easeOut'},
                }}
              >
                {isActive ? (
                  <figure className="work-gallery-active relative m-0 grid w-full min-w-0 content-start text-center">
                    <ProjectFrame image={project.image} />
                    <figcaption className="work-gallery-name min-h-[3.4em] content-start px-[.12rem] pt-[.67rem] text-[clamp(1rem,1.6vw,1.23rem)] font-[680] leading-[1.55] text-balance [overflow-wrap:anywhere]">
                      <Link
                        className="work-gallery-detail relative inline-grid min-h-8 justify-items-center gap-[.15rem] underline-offset-[.24em] hover:[&_.work-gallery-detail-name]:underline"
                        href={projectPath(locale, project.id)}
                        prefetch={false}
                        aria-label={fullTitle}
                      >
                        <span className="work-gallery-detail-name inline-flex items-center justify-center gap-[.47rem]">
                          {name}
                          <ArrowUpRight className="directional shrink-0 text-accent" size={16} aria-hidden="true" />
                        </span>
                        {description && (
                          <span className="work-gallery-detail-description max-w-[42ch] text-[.78rem] font-medium text-muted">
                            {description}
                          </span>
                        )}
                      </Link>
                    </figcaption>
                  </figure>
                ) : (
                  <button
                    type="button"
                    className="work-gallery-preview m-0 grid w-full min-w-0 content-start p-0 text-center text-muted transition-colors duration-[180ms] ease-in-out hover:text-ink focus-visible:text-ink"
                    aria-label={fullTitle}
                    onClick={() => goTo(index)}
                  >
                    <ProjectFrame image={project.image} />
                    <span className="work-gallery-preview-name min-h-[3.4em] content-start px-[.12rem] pt-[.67rem] text-[.83rem] leading-[1.55] text-balance [overflow-wrap:anywhere]">
                      {name}
                    </span>
                  </button>
                )}
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>
      <span className="sr-only" aria-live="polite">
        {titles[portfolioProjects[activeIndex].titleKey]}
      </span>

      <div className="mt-[.65rem] flex items-center justify-center gap-[clamp(.35rem,1.5vw,1rem)]">
        <button
          type="button"
          className="grid size-[2.6rem] shrink-0 place-items-center rounded-full border border-line bg-panel p-0 text-ink transition-[border-color,color] duration-200 ease-in-out hover:border-accent hover:text-accent"
          aria-label="Previous project"
          onClick={() => step(-1)}
        >
          <PrevIcon size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
        <div className="flex max-w-[19rem] flex-wrap justify-center" role="group" aria-label={title}>
          {portfolioProjects.map((project, index) => (
            <button
              key={project.id}
              type="button"
              aria-pressed={index === activeIndex}
              aria-label={titles[project.titleKey]}
              className="work-gallery-dot grid h-6 w-[clamp(1rem,4.9vw,1.5rem)] place-items-center p-0"
              onClick={() => goTo(index)}
            />
          ))}
        </div>
        <button
          type="button"
          className="grid size-[2.6rem] shrink-0 place-items-center rounded-full border border-line bg-panel p-0 text-ink transition-[border-color,color] duration-200 ease-in-out hover:border-accent hover:text-accent"
          aria-label="Next project"
          onClick={() => step(1)}
        >
          <NextIcon size={18} strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
