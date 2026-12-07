'use client';

import {ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import Image from 'next/image';
import {useId, useRef, useState, type KeyboardEvent} from 'react';
import type {ProjectShot} from '@/lib/project-details';
import styles from './project-gallery.module.css';

const labels = {
  fa: {
    title: 'تصاویر پروژه', expand: 'نمایش بزرگ', close: 'بستن تصویر', original: 'تصویر اصلی',
    previous: 'تصویر قبلی', next: 'تصویر بعدی',
  },
  en: {
    title: 'Project images', expand: 'Expand image', close: 'Close image', original: 'Original image',
    previous: 'Previous image', next: 'Next image',
  },
};

export function ProjectGallery({shots, language}: {shots: ProjectShot[]; language: 'en' | 'fa'}) {
  const copy = labels[language];
  const rtl = language === 'fa';
  const [selected, setSelected] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const touch = useRef<{x: number; y: number} | null>(null);
  const dialogTitle = useId();
  const length = shots.length;
  const shot = shots[selected];
  if (!shot) return null;

  const wrap = (index: number) => (index + length) % length;
  const multiple = length > 1;
  const step = (direction: 1 | -1) => setSelected(index => wrap(index + direction));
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
    <div className={styles.controls}>
      <button type="button" onClick={() => step(-1)} aria-label={copy.previous}><BackIcon size={18} aria-hidden="true"/></button>
      <span dir="ltr" aria-live="polite">{number.format(selected + 1)} / {number.format(length)}</span>
      <button type="button" onClick={() => step(1)} aria-label={copy.next}><NextIcon size={18} aria-hidden="true"/></button>
    </div>
  );

  return (
    <section className={styles.carousel} aria-label={copy.title} lang={language} dir={rtl ? 'rtl' : 'ltr'} onKeyDown={handleKeys}>
      <figure className={styles.figure}>
        <div className={styles.stage} data-stack={multiple}
          onTouchStart={event => {
            const point = event.touches[0];
            touch.current = event.touches.length === 1 ? {x: point.clientX, y: point.clientY} : null;
          }}
          onTouchCancel={() => { touch.current = null; }}
          onTouchEnd={event => {
            const start = touch.current;
            touch.current = null;
            if (!multiple || !start) return;
            const point = event.changedTouches[0];
            const delta = point.clientX - start.x;
            if (Math.abs(delta) >= 42 && Math.abs(delta) > Math.abs(point.clientY - start.y)) {
              step((delta > 0) === rtl ? 1 : -1);
            }
          }}>
          {shots.map((item, index) => {
            if (!visible.has(index)) return null;
            const position = index === selected ? 'current' : index === wrap(selected + 1) ? 'next' : 'previous';
            return (
              <div className={styles.slide} data-position={position} key={item.src} aria-hidden={position !== 'current' || undefined}>
                <Image src={item.src} alt={position === 'current' ? item.alt : ''} fill sizes="(max-width: 860px) 85vw, 44vw"/>
              </div>
            );
          })}
        </div>
        <figcaption className={styles.caption}>
          <div className={styles.captionCopy}>
            <strong aria-live="polite">{shot.title}</strong>
            {shot.description && <p>{shot.description}</p>}
          </div>
          <div className={styles.actions}>
            {controls}
            <button type="button" className={styles.expand} onClick={() => dialog.current?.showModal()}>
              <Maximize2 size={16} aria-hidden="true"/>{copy.expand}
            </button>
          </div>
        </figcaption>
      </figure>

      <dialog className={styles.dialog} ref={dialog} aria-labelledby={dialogTitle}
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className={styles.dialogInner}>
          <div className={styles.dialogTop}>
            <h3 id={dialogTitle} aria-live="polite">{shot.title}</h3>
            <button type="button" onClick={() => dialog.current?.close()} aria-label={copy.close}><X size={21} aria-hidden="true"/></button>
          </div>
          <div className={styles.dialogImage}>
            <Image src={shot.src} alt={shot.alt} fill sizes="(max-width: 860px) 94vw, 1280px"/>
          </div>
          <div className={styles.dialogBottom}>
            <a href={shot.src} target="_blank" rel="noopener noreferrer">{copy.original}<ArrowUpRight size={16} aria-hidden="true"/></a>
            {controls}
          </div>
        </div>
      </dialog>
    </section>
  );
}
