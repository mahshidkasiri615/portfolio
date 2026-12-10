'use client';

import {ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import Image from 'next/image';
import {useId, useRef, useState, type KeyboardEvent} from 'react';
import type {ProjectShot} from './project-details';

const labels = {
  fa: {
    title: 'تصاویر پروژه',
    expand: 'نمایش بزرگ',
    close: 'بستن تصویر',
    original: 'تصویر اصلی',
    previous: 'تصویر قبلی',
    next: 'تصویر بعدی',
  },
  en: {
    title: 'Project images',
    expand: 'Expand image',
    close: 'Close image',
    original: 'Original image',
    previous: 'Previous image',
    next: 'Next image',
  },
};

export function ProjectGallery({shots, language}: {shots: ProjectShot[]; language: 'en' | 'fa'}) {
  const copy = labels[language];
  const rtl = language === 'fa';
  const [selected, setSelected] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x: number; y: number} | null>(null);
  const dialogTitle = useId();
  const length = shots.length;
  const shot = shots[selected];
  if (!shot) return null;

  const wrap = (index: number) => (index + length) % length;
  const multiple = length > 1;
  const step = (direction: 1 | -1) => setSelected((index) => wrap(index + direction));
  const BackIcon = rtl ? ChevronRight : ChevronLeft;
  const NextIcon = rtl ? ChevronLeft : ChevronRight;
  const number = new Intl.NumberFormat(language);
  const visible = new Set([selected, wrap(selected + 1), wrap(selected - 1)]);

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (!multiple || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    step((event.key === 'ArrowRight') !== rtl ? 1 : -1);
  }

  const controls = multiple && (
    <div className="pg-controls flex flex-wrap items-center gap-[.45rem] text-[.79rem] text-muted">
      <button
        type="button"
        className="inline-flex min-h-10 min-w-10 items-center justify-center gap-[.38rem] rounded-[.55rem] border border-line bg-panel text-ink hover:border-accent hover:text-accent"
        onClick={() => step(-1)}
        aria-label={copy.previous}
      >
        <BackIcon size={18} aria-hidden="true" />
      </button>
      <span dir="ltr" aria-live="polite">
        {number.format(selected + 1)} / {number.format(length)}
      </span>
      <button
        type="button"
        className="inline-flex min-h-10 min-w-10 items-center justify-center gap-[.38rem] rounded-[.55rem] border border-line bg-panel text-ink hover:border-accent hover:text-accent"
        onClick={() => step(1)}
        aria-label={copy.next}
      >
        <NextIcon size={18} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <section
      className="pg-carousel min-w-0 [--case-border:color-mix(in_oklab,var(--accent)_41%,var(--line))]"
      aria-label={copy.title}
      lang={language}
      dir={rtl ? 'rtl' : 'ltr'}
      onKeyDown={handleKeys}
    >
      <figure className="pg-figure m-0 rounded-[1.15rem] border border-[var(--case-border)] bg-[linear-gradient(160deg,var(--panel),var(--bg))] p-[clamp(.55rem,1.25vw,1.05rem)] shadow-[inset_0_1px_color-mix(in_oklab,var(--accent)_18%,transparent),0_1.5rem_3.8rem_#120B1B26]">
        <div
          className="pg-stage grid aspect-[1.86] isolate place-items-center rounded-[.65rem] bg-[color-mix(in_oklab,var(--panel)_77%,var(--accent))] [perspective:1050px] touch-pan-y [--offset:1] rtl:[--offset:-1] data-[stack=true]:bg-[radial-gradient(ellipse_at_center,var(--case-glow),transparent_75%),var(--bg)]"
          data-stack={multiple}
          onTouchStart={(event) => {
            const point = event.touches[0];
            touch.current = event.touches.length === 1 ? {x: point.clientX, y: point.clientY} : null;
          }}
          onTouchCancel={() => {
            touch.current = null;
          }}
          onTouchEnd={(event) => {
            const start = touch.current;
            touch.current = null;
            if (!multiple || !start) return;
            const point = event.changedTouches[0];
            const delta = point.clientX - start.x;
            if (Math.abs(delta) >= 42 && Math.abs(delta) > Math.abs(point.clientY - start.y)) {
              step(delta > 0 === rtl ? 1 : -1);
            }
          }}
        >
          {shots.map((item, index) => {
            if (!visible.has(index)) return null;
            const position =
              index === selected ? 'current' : index === wrap(selected + 1) ? 'next' : 'previous';
            return (
              <div
                className="pg-slide relative col-start-1 row-start-1 aspect-[1.93] w-full rounded-[.55rem] border border-[var(--case-border)] bg-bg shadow-[0_.45rem_1.15rem_#11091D45] transition-[transform,opacity] duration-[480ms] ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none [[data-stack=true]_&]:w-[79%] [&_img]:object-contain [&_img]:p-[.2rem]"
                data-position={position}
                key={item.src}
                aria-hidden={position !== 'current' || undefined}
              >
                <Image
                  src={item.src}
                  alt={position === 'current' ? item.alt : ''}
                  fill
                  sizes="(max-width: 860px) 85vw, 44vw"
                  loading={position === 'current' ? 'eager' : 'lazy'}
                  fetchPriority={position === 'current' && index === 0 ? 'high' : undefined}
                />
              </div>
            );
          })}
        </div>
        <figcaption className="pg-caption flex flex-wrap items-center justify-between gap-x-[.85rem] gap-y-[.55rem] px-[.16rem] pt-3 pb-[.05rem]">
          <div className="pg-caption-copy min-w-0 flex-1 basis-40 [&_strong]:text-[.88rem] [&_strong]:text-ink [&_p]:text-[.83rem] [&_p]:leading-[1.6] [&_p]:text-muted">
            <strong aria-live="polite">{shot.title}</strong>
            {shot.description && <p>{shot.description}</p>}
          </div>
          <div className="pg-actions flex flex-wrap items-center gap-[.45rem]">
            {controls}
            <button
              type="button"
              className="pg-expand inline-flex min-h-10 min-w-10 items-center justify-center gap-[.38rem] rounded-[.55rem] border border-line bg-panel px-[.62rem] text-[.76rem] font-[720] text-ink hover:border-accent hover:text-accent"
              onClick={() => {
                dialog.current?.showModal();
                setExpanded(true);
              }}
            >
              <Maximize2 size={16} aria-hidden="true" />
              {copy.expand}
            </button>
          </div>
        </figcaption>
      </figure>

      <dialog
        className="pg-dialog fixed inset-0 m-auto h-auto max-h-[94vh] w-[min(94vw,86rem)] max-w-none rounded-[.9rem] border border-[var(--case-border)] bg-bg p-0 text-ink shadow-[0_1.5rem_5rem_#10091A78] backdrop:bg-[#100A18DC] backdrop:backdrop-blur-[7px]"
        ref={dialog}
        aria-labelledby={dialogTitle}
        onClose={() => setExpanded(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <div className="pg-dialog-inner p-[clamp(.6rem,1.5vw,1.15rem)]">
          <div className="pg-dialog-top mb-[.65rem] flex flex-wrap items-center justify-between gap-x-[.85rem] gap-y-[.55rem]">
            <h3 id={dialogTitle} className="m-0 text-[.95rem]" aria-live="polite">
              {shot.title}
            </h3>
            <button
              type="button"
              className="inline-flex min-h-10 min-w-10 items-center justify-center gap-[.38rem] rounded-[.55rem] border border-line bg-panel text-ink hover:border-accent hover:text-accent"
              onClick={() => dialog.current?.close()}
              aria-label={copy.close}
            >
              <X size={21} aria-hidden="true" />
            </button>
          </div>
          <div className="pg-dialog-image relative min-h-44 h-[min(70vh,780px)] rounded-[.6rem] bg-panel max-[600px]:h-[min(65vh,110vw)] [&_img]:object-contain">
            {expanded && <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 860px) 94vw, 1280px" />}
          </div>
          <div className="pg-dialog-bottom flex flex-wrap items-center justify-between gap-x-[.85rem] gap-y-[.55rem] pt-[.55rem]">
            <a className="inline-flex items-center gap-[.3rem] text-[.83rem] text-accent" href={shot.src} target="_blank" rel="noopener noreferrer">
              {copy.original}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {controls}
          </div>
        </div>
      </dialog>
    </section>
  );
}
