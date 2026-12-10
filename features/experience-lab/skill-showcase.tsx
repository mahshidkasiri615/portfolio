'use client';

import {lazy, Suspense, useId, useRef, useState, type KeyboardEvent} from 'react';
import {Box, Gauge, MonitorSmartphone, Palette, ShieldCheck, WandSparkles} from 'lucide-react';
import {labCopy} from './copy';
import {Transformation} from './transformation';
import {lab as styles} from './lab-styles';

const Responsive = lazy(() => import('./responsive').then(({Responsive}) => ({default: Responsive})));
const ThemeEngine = lazy(() => import('./theme-engine').then(({ThemeEngine}) => ({default: ThemeEngine})));
const Resilience = lazy(() => import('./resilience').then(({Resilience}) => ({default: Resilience})));
const Configurator = lazy(() => import('./configurator').then(({Configurator}) => ({default: Configurator})));
const Performance = lazy(() => import('./performance').then(({Performance}) => ({default: Performance})));

const demos = [
  {icon: WandSparkles, Demo: Transformation},
  {icon: MonitorSmartphone, Demo: Responsive},
  {icon: Palette, Demo: ThemeEngine},
  {icon: ShieldCheck, Demo: Resilience},
  {icon: Box, Demo: Configurator},
  {icon: Gauge, Demo: Performance},
];

export function SkillShowcase({locale}: {locale: string}) {
  const copy = labCopy(locale);
  const dir = locale === 'fa' ? 'rtl' : 'ltr';
  const [active, setActive] = useState(0);
  const baseId = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const count = demos.length;
    const forward = dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight';
    const backward = dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft';
    let target: number;
    switch (event.key) {
      case 'Home':
        target = 0;
        break;
      case 'End':
        target = count - 1;
        break;
      case forward:
      case 'ArrowDown':
        target = (index + 1) % count;
        break;
      case backward:
      case 'ArrowUp':
        target = (index + count - 1) % count;
        break;
      default:
        return;
    }
    event.preventDefault();
    setActive(target);
    tabs.current[target]?.focus();
  }
  return (
    <div className={styles.shell} lang={locale === 'fa' ? 'fa' : 'en'} dir={dir}>
      <header className={styles.labHeader}>
        <span className={styles.labMark} aria-hidden="true">
          <Box size={21} strokeWidth={1.4} />
        </span>
        <strong lang="en" dir="ltr">
          {copy.lab}
        </strong>
      </header>
      <div className={styles.workspace}>
        <div className={styles.tabs} role="tablist" aria-label={copy.lab} dir={dir}>
          {demos.map(({icon: Icon}, index) => (
            <button
              type="button"
              key={index}
              role="tab"
              className={styles.tab}
              aria-selected={active === index}
              tabIndex={active === index ? 0 : -1}
              id={baseId + '-tab-' + index}
              aria-controls={baseId + '-panel-' + index}
              ref={(node) => {
                tabs.current[index] = node;
              }}
              onClick={() => setActive(index)}
              onKeyDown={(event) => navigate(event, index)}
            >
              <span className={styles.tabIcon}>
                <Icon size={17} strokeWidth={1.65} aria-hidden="true" />
              </span>
              {copy.tabs[index]}
            </button>
          ))}
        </div>
        {demos.map(({Demo}, index) => (
          <div
            key={index}
            role="tabpanel"
            hidden={index !== active}
            id={baseId + '-panel-' + index}
            aria-labelledby={baseId + '-tab-' + index}
            className={styles.panel}
            dir={dir}
            data-lenis-prevent
          >
            {index === active && (
              <div className={styles.panelContent}>
                <header className={styles.panelHeader}>
                  <h3>{copy.tabs[index]}</h3>
                  <p className={styles.introduction}>{copy.introductions[index]}</p>
                  <p>{copy.hints[index]}</p>
                </header>
                <Suspense fallback={null}>
                  <Demo copy={copy} />
                  <p className={styles.technique}>{copy.techniques[index]}</p>
                </Suspense>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
