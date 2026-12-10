'use client';

import {useEffect, useId, useRef, useState, type CSSProperties} from 'react';
import {traceWires} from './wire-paths';
import {animateDock} from './animate-dock';

const turnSections = [
  {selector: '#about', spread: 1.08},
  {selector: '#work', spread: 0.92, guide: true},
  {selector: '#skills', spread: 0.63},
];
const jacketTones = ['plum', 'brass', 'rose', 'sand'];
const strokeFinishes = [
  {key: 'depth', tone: '', finish: 'depth'},
  {key: 'sheen', tone: '', finish: 'sheen'},
  ...jacketTones.map((tone) => ({key: tone, tone, finish: 'jacket'})),
];

type RouteLayout = {
  width: number;
  height: number;
  rtl: boolean;
  route: ReturnType<typeof traceWires>;
};

export function NarrativeOverlay() {
  const root = useRef<HTMLDivElement>(null);
  const [layout, setLayout] = useState<RouteLayout>();
  const id = useId();

  useEffect(() => {
    const page = root.current?.parentElement;
    const hero = page?.querySelector('.hero');
    const tangle = hero?.querySelector('.hero-wire-stage');
    const contact = page?.querySelector('#contact');
    const dock = contact?.querySelector('.closing-art');
    if (!page || !hero || !tangle || !contact || !dock) return;
    const sections = turnSections.flatMap(({selector, ...shape}) => {
      const section = page.querySelector(selector);
      const before = section?.previousElementSibling;
      return section && before ? [{section, before, shape}] : [];
    });
    const stopDock = animateDock(dock, document.documentElement.dir === 'rtl');
    let frame = 0;

    const measure = () => {
      frame = 0;
      const bounds = page.getBoundingClientRect();
      const width = bounds.width;
      const rtl = document.documentElement.dir === 'rtl';
      const box = (element: Element) => {
        const rect = element.getBoundingClientRect();
        return {
          x: rtl ? bounds.right - rect.right : rect.left - bounds.left,
          y: rect.top - bounds.top,
          width: rect.width,
          height: rect.height,
        };
      };
      const turns = sections.map(({section, before, shape}) => {
        const paddingBefore = parseFloat(getComputedStyle(before).paddingBlockEnd);
        const paddingAfter = parseFloat(getComputedStyle(section).paddingBlockStart);
        const lead = Math.max(0, paddingBefore - 22);
        return {...shape, y: box(section).y - lead, height: lead + paddingAfter - 21};
      });
      const section = box(hero);
      const route = traceWires(
        width,
        box(tangle),
        box(dock),
        turns,
        (width - section.width) / 2,
        section.y + section.height,
        box(contact).y,
      );
      setLayout({width, height: bounds.height, rtl, route});
    };

    const resize = new ResizeObserver(() => {
      if (!frame) frame = requestAnimationFrame(measure);
    });
    [
      page,
      hero,
      tangle,
      contact,
      dock,
      ...sections.flatMap(({section, before}) => [section, before]),
    ].forEach((element) => resize.observe(element));
    frame = requestAnimationFrame(measure);
    return () => {
      stopDock?.();
      resize.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="narrative-thread" ref={root} aria-hidden="true">
      {layout && (
        <>
          <svg viewBox={`0 0 ${layout.width} ${layout.height}`} focusable="false">
            <defs>
              {layout.route.wires.map(({heroPath, heroCrossing, path}, index) => (
                <g key={index}>
                  <path id={`${id}-hero-wire-${index}`} d={heroPath} />
                  <path id={`${id}-hero-crossing-${index}`} d={heroCrossing} />
                  <path id={`${id}-wire-${index}`} d={path} />
                </g>
              ))}
              {strokeFinishes.map(({key, tone, finish}) => (
                <linearGradient
                  key={key}
                  id={`${id}-${key}`}
                  className="narrative-cable"
                  data-tone={tone}
                  data-finish={finish}
                  gradientUnits="userSpaceOnUse"
                  x1="0"
                  x2="0"
                  y1="0"
                  y2={layout.height}
                >
                  {layout.route.stops.map(({y, opacity}, index) => (
                    <stop
                      key={index}
                      offset={Math.max(0, Math.min(1, y / layout.height))}
                      stopOpacity={opacity}
                    />
                  ))}
                </linearGradient>
              ))}
              <linearGradient id={`${id}-satin`} x2="100%" y2="0%">
                <stop className="narrative-guide-dark" />
                <stop offset="38%" className="narrative-guide-light" />
                <stop offset="64%" className="narrative-guide-mid" />
                <stop offset="100%" className="narrative-guide-dark" />
              </linearGradient>
            </defs>
            <g transform={layout.rtl ? `translate(${layout.width} 0) scale(-1 1)` : undefined}>
              {layout.route.turns.map(
                ({guide}, index) =>
                  guide && (
                    <g
                      key={index}
                      className="narrative-guide"
                      transform={`translate(${guide.x} ${guide.y}) rotate(${guide.rotation})`}
                    >
                      <rect
                        x="-4"
                        y={-guide.span / 2 + 1}
                        width="8"
                        height={guide.span}
                        rx="3"
                        className="narrative-guide-shadow"
                      />
                      <rect
                        x="-4"
                        y={-guide.span / 2}
                        width="8"
                        height={guide.span}
                        rx="3"
                        fill={`url(#${id}-satin)`}
                        className="narrative-guide-shell"
                      />
                    </g>
                  ),
              )}
              {['wire', 'hero-wire', 'hero-crossing'].flatMap((part) =>
                layout.route.wires.map((_, index) => {
                  const href = `#${id}-${part}-${index}`;
                  const style =
                    part === 'wire'
                      ? undefined
                      : ({'--cable-gauge': `${layout.route.heroGauge}px`} as CSSProperties);
                  return (
                    <g
                      key={`${part}-${index}`}
                      className="narrative-cable"
                      data-part={part}
                      data-tone={jacketTones[index]}
                      style={style}
                    >
                      <use href={href} stroke={`url(#${id}-depth)`} className="narrative-cable-shadow" />
                      <use href={href} stroke={`url(#${id}-depth)`} className="narrative-cable-edge" />
                      <use
                        href={href}
                        stroke={`url(#${id}-${jacketTones[index]})`}
                        className="narrative-cable-body"
                      />
                      <use href={href} stroke={`url(#${id}-sheen)`} className="narrative-cable-rim" />
                    </g>
                  );
                }),
              )}
              {layout.route.turns.flatMap(({crossings}, turn) =>
                crossings.map(({wire, path}, index) => (
                  <g key={`${turn}-${index}`} className="narrative-cable narrative-crossing">
                    <path d={path} stroke={`url(#${id}-depth)`} className="narrative-cable-shadow" />
                    <path d={path} stroke={`url(#${id}-depth)`} className="narrative-cable-edge" />
                    <path
                      d={path}
                      stroke={`url(#${id}-${jacketTones[wire]})`}
                      className="narrative-cable-body"
                    />
                    <path d={path} stroke={`url(#${id}-sheen)`} className="narrative-cable-rim" />
                  </g>
                )),
              )}
            </g>
          </svg>
        </>
      )}
    </div>
  );
}
