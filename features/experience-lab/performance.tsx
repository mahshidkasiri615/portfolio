import {useEffect, useRef, useState} from 'react';
import {Gauge} from 'lucide-react';
import {BrowserFrame, ProductArt, Reset, type DemoProps} from './ui';
import {lab as styles} from './lab-styles';

const connections = [
  {rate: 4200, rtt: 35},
  {rate: 750, rtt: 95},
  {rate: 155, rtt: 210},
];
const optimizations = {smaller: true, priority: true, defer: true, reserve: true};
type Optimizations = typeof optimizations;

function model(network: number, cpu: number, flags: Optimizations) {
  const {rate, rtt} = connections[network];
  const transfer = (kb: number) => rtt + (kb / rate) * 1000;
  const multiplier = cpu === 0 ? 1 : 2.6;
  const document = transfer(15);
  const css = document + transfer(24);
  const image = flags.smaller ? 185 : 770;
  const critical = flags.defer ? 68 : 190;
  const secondary = flags.defer ? 75 : 210;
  // The comparison models two independent connections with the same capacity and latency.
  const fcp = css + 35 * multiplier;
  const lcp = Math.max(fcp, css + (flags.priority ? 0 : transfer(critical)) + transfer(image));
  const blocking = Math.max(0, (flags.defer ? 58 : 190) * multiplier - 50);
  const ready = Math.max(lcp, css + transfer(critical) + (flags.defer ? 58 : 190) * multiplier);
  const load = (flags.defer ? ready : Math.max(ready, css)) + transfer(secondary);
  // One modeled late image shifts 40% of the viewport by 30% of its height.
  const cls = flags.reserve ? 0 : 0.4 * 0.3;
  return {
    stages: [0, document, fcp, lcp, ready, load],
    metrics: [fcp, lcp, blocking, cls, 15 + 24 + image + critical + secondary, ready, load],
  };
}
type Lane = ReturnType<typeof model>;
const unoptimized = {smaller: false, priority: false, defer: false, reserve: false};
const seconds = (ms: number) => (ms / 1000).toFixed(2) + ' s';
const formatters = [
  seconds,
  seconds,
  (value: number) => Math.round(value) + ' ms',
  (value: number) => value.toFixed(2),
  (value: number) => value + ' KB',
  seconds,
  seconds,
];
const changePercent = (before: number, after: number) => Math.round(((after - before) / before) * 100);
const percent = (value: number) => (value > 0 ? '+' : '') + value + '%';

function RaceLane({
  lane,
  elapsed,
  copy,
  after,
}: {
  lane: Lane;
  elapsed: number;
  after: boolean;
  copy: DemoProps['copy'];
}) {
  const stage = elapsed < 0 ? 0 : lane.stages.findLastIndex((time) => elapsed >= time);
  const time = Math.max(0, Math.min(elapsed, lane.stages[5]));
  return (
    <div className={styles.lane} data-finished={stage === 5} data-after={after}>
      <strong>{after ? copy.after : copy.before}</strong>
      <BrowserFrame address="aurel / studio-01">
        <div className={styles.racePage} data-stage={stage} aria-hidden="true">
          <ProductArt />
          <b>AUREL / 01</b>
          <span>{copy.audio}</span>
        </div>
      </BrowserFrame>
      <div className={styles.laneTime}>
        <bdi>{seconds(time)}</bdi>
        <span>{copy.resources[stage]}</span>
      </div>
      <progress
        max={lane.stages[5]}
        value={time}
        aria-label={(after ? copy.after : copy.before) + ' · ' + copy.simulation}
      />
    </div>
  );
}

export function Performance({copy}: DemoProps) {
  const [network, setNetwork] = useState(1);
  const [cpu, setCpu] = useState(0);
  const [flags, setFlags] = useState(optimizations);
  const [elapsed, setElapsed] = useState(-1);
  const [running, setRunning] = useState(false);
  const [measurement, setMeasurement] = useState<number[] | 'error' | null>(null);
  const [measuring, setMeasuring] = useState(false);
  const worker = useRef<Worker | null>(null);
  const before = model(network, cpu, unoptimized);
  const after = model(network, cpu, flags);
  const end = Math.max(before.stages[5], after.stages[5]);
  const complete = elapsed >= end;

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    let frame = 0;
    function tick(now: number) {
      const time = Math.min(now - start, end);
      setElapsed(time);
      if (time < end) frame = requestAnimationFrame(tick);
      else setRunning(false);
    }
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running, end]);
  useEffect(() => () => worker.current?.terminate(), []);

  function measure() {
    setMeasurement(null);
    setMeasuring(true);
    function done(result: number[] | 'error') {
      worker.current?.terminate();
      worker.current = null;
      setMeasurement(result);
      setMeasuring(false);
    }
    try {
      const task = new Worker('/lab-lookup-worker.js');
      worker.current = task;
      task.onmessage = (event) => done(Array.isArray(event.data) ? event.data : 'error');
      task.onerror = () => done('error');
      task.postMessage(null);
    } catch {
      done('error');
    }
  }

  return (
    <div className={styles.demoStack}>
      <fieldset className={styles.raceControls} disabled={running || measuring}>
        <span className={styles.tag}>{copy.simulation}</span>
        <label className={styles.inlineField}>
          {copy.network}
          <select
            value={network}
            onChange={(event) => {
              setNetwork(Number(event.target.value));
              setElapsed(-1);
            }}
          >
            {copy.networks.map((name, index) => (
              <option key={name} value={index}>
                {name}
              </option>
            ))}
          </select>
        </label>
        <label className={styles.inlineField}>
          {copy.cpu}
          <select
            value={cpu}
            onChange={(event) => {
              setCpu(Number(event.target.value));
              setElapsed(-1);
            }}
          >
            {copy.cpus.map((name, index) => (
              <option key={name} value={index}>
                {name}
              </option>
            ))}
          </select>
        </label>
      </fieldset>
      <div className={styles.race}>
        <RaceLane copy={copy} lane={before} elapsed={elapsed} after={false} />
        <RaceLane copy={copy} lane={after} elapsed={elapsed} after />
      </div>
      {complete && (
        <div className={styles.metricHighlights} aria-hidden="true">
          {[1, 3, 6].map((index) => {
            const change = changePercent(before.metrics[index], after.metrics[index]);
            return (
              <div key={index}>
                <span>{copy.metrics[index]}</span>
                <strong data-better={change < 0}>
                  <bdi>{percent(change)}</bdi>
                </strong>
              </div>
            );
          })}
        </div>
      )}
      <div className={`${styles.toolbar} ${styles.raceAction}`}>
        <button
          className={styles.action}
          type="button"
          disabled={running || measuring}
          onClick={() => {
            setElapsed(0);
            setRunning(true);
          }}
        >
          <Gauge size={17} aria-hidden="true" />
          {running ? copy.restarting : copy.start}
        </button>
        <Reset
          label={copy.reset}
          onClick={() => {
            worker.current?.terminate();
            worker.current = null;
            setMeasuring(false);
            setRunning(false);
            setElapsed(-1);
            setMeasurement(null);
            setFlags(optimizations);
            setNetwork(1);
            setCpu(0);
          }}
        />
      </div>
      <p className={styles.note}>{copy.simulateNote}</p>
      {complete && (
        <>
          <p className={styles.note} role="status">
            {copy.raceDone}
          </p>
          <table className={styles.metrics} aria-label={copy.simulation}>
            <thead>
              <tr>
                <th scope="col">{copy.simulation}</th>
                <th scope="col">{copy.before}</th>
                <th scope="col">{copy.after}</th>
                <th scope="col" aria-label={copy.change}>
                  Δ
                </th>
              </tr>
            </thead>
            <tbody>
              {copy.metrics.map((name, index) => {
                const baseline = before.metrics[index],
                  next = after.metrics[index];
                return (
                  <tr key={name}>
                    <th scope="row" title={copy.metricDetails[index]}>
                      {name}
                    </th>
                    <td>
                      <bdi>{formatters[index](baseline)}</bdi>
                    </td>
                    <td>
                      <bdi>{formatters[index](next)}</bdi>
                    </td>
                    <td>
                      <bdi>{percent(changePercent(baseline, next))}</bdi>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </>
      )}
      <details className={styles.details}>
        <summary>{copy.inspect}</summary>
        <p className={styles.note}>{copy.inspectText}</p>
        <fieldset className={styles.switches} disabled={running}>
          {(Object.keys(optimizations) as (keyof Optimizations)[]).map((key) => (
            <label key={key}>
              <input
                type="checkbox"
                checked={flags[key]}
                onChange={(event) => {
                  setFlags({...flags, [key]: event.target.checked});
                  setElapsed(-1);
                }}
              />
              {copy[key]}
            </label>
          ))}
        </fieldset>
      </details>
      <details className={styles.details}>
        <summary>{copy.measured}</summary>
        <p className={styles.note}>{copy.benchmarkNote}</p>
        <button className={styles.control} type="button" onClick={measure} disabled={running || measuring}>
          {measuring ? copy.benchmarkBusy : copy.benchmark}
        </button>
        {measurement === 'error' && (
          <p className={styles.note} role="status">
            {copy.benchmarkError}
          </p>
        )}
        {Array.isArray(measurement) && (
          <table className={styles.metrics} aria-label={copy.measured}>
            <thead>
              <tr>
                <th scope="col">{copy.lookup}</th>
                <th scope="col">{copy.before}</th>
                <th scope="col">{copy.after}</th>
                <th scope="col" aria-label={copy.change}>
                  Δ
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{copy.median}</td>
                <td>
                  <bdi>{measurement[0].toFixed(2)} ms</bdi>
                </td>
                <td>
                  <bdi>{measurement[1].toFixed(2)} ms</bdi>
                </td>
                <td>
                  <bdi>
                    {measurement[0] > 0 ? percent(changePercent(measurement[0], measurement[1])) : '—'}
                  </bdi>
                </td>
              </tr>
            </tbody>
          </table>
        )}
      </details>
    </div>
  );
}
