import {lazy, Suspense, useState} from 'react';
import {Pause, Play} from 'lucide-react';
import {ProductArt, Reset, type DemoProps} from './ui';
import {lab as styles} from './lab-styles';

const Studio = lazy(() => import('./studio'));
const defaults = {color: '#aa7855', matte: false, intensity: 3.1, angle: 42, zoom: 5.7, rotate: false};
export type StudioSettings = typeof defaults;

export function Configurator({copy}: DemoProps) {
  const [settings, setSettings] = useState(defaults);
  const [camera, setCamera] = useState(0);
  const [supported, setSupported] = useState(true);
  const change = (patch: Partial<StudioSettings>) => setSettings((current) => ({...current, ...patch}));
  return (
    <div className={styles.demoStack}>
      <div className={styles.studio}>
        {supported ? (
          <Suspense fallback={<ProductArt />}>
            <Studio
              settings={settings}
              camera={camera}
              label={copy.tabs[4]}
              onUnavailable={() => setSupported(false)}
            />
          </Suspense>
        ) : (
          <ProductArt />
        )}
        <span className={styles.studioMark} lang="en">
          AUREL / 01
        </span>
      </div>
      {!supported && (
        <p className={styles.note} role="status">
          {copy.noWebgl}
        </p>
      )}
      <fieldset className={styles.settings} disabled={!supported}>
        <label>
          {copy.finish}
          <input
            type="color"
            value={settings.color}
            onChange={(event) => change({color: event.target.value})}
          />
        </label>
        <label>
          {copy.surface}
          <select
            value={String(settings.matte)}
            onChange={(event) => change({matte: event.target.value === 'true'})}
          >
            <option value="false">{copy.metal}</option>
            <option value="true">{copy.matte}</option>
          </select>
        </label>
        <label>
          {copy.intensity}
          <input
            type="range"
            min={0.6}
            max={5}
            step={0.1}
            value={settings.intensity}
            onChange={(event) => change({intensity: event.target.valueAsNumber})}
          />
        </label>
        <label>
          {copy.angle}
          <input
            type="range"
            min={0}
            max={360}
            value={settings.angle}
            onChange={(event) => change({angle: event.target.valueAsNumber})}
          />
        </label>
        <label>
          {copy.zoom}
          <input
            type="range"
            min={3.5}
            max={8}
            step={0.1}
            value={8 - settings.zoom + 3.5}
            onChange={(event) => change({zoom: 11.5 - event.target.valueAsNumber})}
          />
        </label>
      </fieldset>
      {supported && (
        <div className={styles.toolbar}>
          <button
            className={styles.control}
            type="button"
            aria-pressed={settings.rotate}
            onClick={() => change({rotate: !settings.rotate})}
          >
            {settings.rotate ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {copy.auto}
          </button>
          <Reset
            label={copy.resetCamera}
            onClick={() => {
              change({zoom: defaults.zoom, rotate: false});
              setCamera((value) => value + 1);
            }}
          />
        </div>
      )}
    </div>
  );
}
