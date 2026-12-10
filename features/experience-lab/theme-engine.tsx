import {useState, type CSSProperties} from 'react';
import {BrowserFrame, Reset, type DemoProps} from './ui';
import {lab as styles} from './lab-styles';

const presets = {
  'Luxury Gold': {accent: '#d8ac71', tone: 'dark', radius: 10, serif: true, spacing: 12},
  'Midnight Violet': {accent: '#a998fb', tone: 'dark', radius: 16, serif: false, spacing: 10},
  'Emerald Studio': {accent: '#208263', tone: 'light', radius: 12, serif: false, spacing: 13},
  'Minimal Monochrome': {accent: '#414147', tone: 'light', radius: 2, serif: false, spacing: 8},
} as const;
const initial = presets['Luxury Gold'];
type Tokens = {accent: string; tone: string; radius: number; serif: boolean; spacing: number};
const series = [28, 42, 37, 63, 51, 78, 67, 92, 81, 98, 86, 100];

function chartColor(accent: string, light: boolean) {
  const channels = [1, 3, 5].map((index) => parseInt(accent.slice(index, index + 2), 16));
  const luminance = (rgb: number[]) =>
    rgb.reduce((sum, value, index) => {
      const channel = value / 255;
      return (
        sum +
        [0.2126, 0.7152, 0.0722][index] *
          (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
      );
    }, 0);
  const layer = light ? 1 : luminance([48, 39, 55]);
  const target = light ? 0 : 255;
  for (let mix = 0; mix <= 1; mix += 0.1) {
    const color = channels.map((channel) => Math.round(channel + (target - channel) * mix));
    const brightness = luminance(color);
    if ((Math.max(layer, brightness) + 0.05) / (Math.min(layer, brightness) + 0.05) >= 3)
      return 'rgb(' + color.join(',') + ')';
  }
  return light ? '#000' : '#fff';
}

export function ThemeEngine({copy}: DemoProps) {
  const [tokens, setTokens] = useState<Tokens>(initial);
  const [preset, setPreset] = useState('Luxury Gold');
  const [expanded, setExpanded] = useState(false);
  const update = (patch: Partial<Tokens>) => {
    setTokens((current) => ({...current, ...patch}));
    setPreset('');
  };
  const reset = () => {
    setPreset('Luxury Gold');
    setTokens(initial);
    setExpanded(false);
  };
  return (
    <div className={styles.demoStack}>
      <BrowserFrame address="studio / overview">
        <div
          className={styles.dashboard}
          data-tone={tokens.tone}
          style={
            {
              '--local-accent': tokens.accent,
              '--local-chart': chartColor(tokens.accent, tokens.tone === 'light'),
              '--local-radius': tokens.radius + 'px',
              '--local-gap': tokens.spacing + 'px',
              '--local-type': tokens.serif ? 'Georgia, var(--sans)' : 'var(--sans)',
            } as CSSProperties
          }
        >
          <header>
            <strong>{expanded ? copy.activity : copy.overview}</strong>
            <span>{copy.active}</span>
          </header>
          <div className={styles.stats}>
            <div>
              {copy.orders}
              <strong>
                <bdi>{expanded ? '84' : '248'}</bdi>
              </strong>
            </div>
            <div>
              {copy.revenue}
              <strong>
                <bdi>{expanded ? '$2,830' : '$8,460'}</bdi>
              </strong>
            </div>
          </div>
          <div className={styles.chart} role="img" aria-label={copy.activity}>
            {series.map((value, index) => (
              <i key={index} style={{height: (expanded ? 100 - value / 2 : value) + '%'}} />
            ))}
          </div>
          <button type="button" onClick={() => setExpanded(!expanded)}>
            {expanded ? copy.back : copy.explore}
          </button>
        </div>
      </BrowserFrame>
      <div className={styles.settings}>
        <label>
          {copy.preset}
          <select
            value={preset}
            onChange={(event) => {
              const next = event.target.value as keyof typeof presets;
              if (presets[next]) {
                setPreset(next);
                setTokens(presets[next]);
              }
            }}
          >
            <option value="" hidden>
              —
            </option>
            {Object.keys(presets).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label>
          {copy.color}
          <input
            type="color"
            value={tokens.accent}
            onChange={(event) => update({accent: event.target.value})}
          />
        </label>
        <label>
          {copy.tone}
          <select value={tokens.tone} onChange={(event) => update({tone: event.target.value})}>
            <option value="light">{copy.light}</option>
            <option value="dark">{copy.dark}</option>
          </select>
        </label>
        <label>
          {copy.type}
          <select
            value={String(tokens.serif)}
            onChange={(event) => update({serif: event.target.value === 'true'})}
          >
            <option value="false">{copy.sans}</option>
            <option value="true">{copy.serif}</option>
          </select>
        </label>
        <label>
          {copy.radius}
          <input
            type="range"
            min={0}
            max={24}
            value={tokens.radius}
            onChange={(event) => update({radius: event.target.valueAsNumber})}
          />
        </label>
        <label>
          {copy.density}
          <input
            type="range"
            min={5}
            max={18}
            value={tokens.spacing}
            onChange={(event) => update({spacing: event.target.valueAsNumber})}
          />
        </label>
      </div>
      <Reset label={copy.reset} onClick={reset} />
    </div>
  );
}
