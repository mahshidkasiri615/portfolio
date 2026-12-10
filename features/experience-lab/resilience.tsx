import {useEffect, useState} from 'react';
import {CircleAlert, PackageOpen, WifiOff} from 'lucide-react';
import {BrowserFrame, type DemoProps} from './ui';
import {lab as styles} from './lab-styles';

const orders = [
  {id: 'AU-1048', shipped: true},
  {id: 'AU-1049', shipped: false},
  {id: 'AU-1050', shipped: true},
];

export function Resilience({copy}: DemoProps) {
  const [scenario, setScenario] = useState(0);
  const [filter, setFilter] = useState('all');
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!pending && scenario !== 2) return;
    const timer = window.setTimeout(
      () => {
        setScenario(0);
        setPending(false);
      },
      pending ? 650 : 3500,
    );
    return () => clearTimeout(timer);
  }, [pending, scenario]);

  const shown = pending ? 1 : scenario;
  const rows = orders.filter((order) => filter === 'all' || order.shipped);
  const Icon = shown === 3 ? CircleAlert : shown === 4 ? PackageOpen : shown === 5 ? WifiOff : null;
  return (
    <div className={styles.demoStack}>
      <div className={styles.toolbar}>
        <span className={styles.tag}>{copy.simulation}</span>
        {copy.scenarios.map((label, index) => (
          <button
            className={styles.control}
            type="button"
            key={label}
            aria-pressed={index === shown}
            onClick={() => {
              setPending(false);
              setScenario(index);
            }}
          >
            {label}
          </button>
        ))}
      </div>
      <BrowserFrame address="aurel / orders">
        <div className={styles.orders}>
          <header>
            <strong>{copy.orders}</strong>
            <label className={styles.inlineField}>
              {copy.filter}
              <select value={filter} onChange={(event) => setFilter(event.target.value)}>
                <option value="all">{copy.all}</option>
                <option value="shipped">{copy.shipped}</option>
              </select>
            </label>
          </header>
          <div className={styles.systemState} data-state={shown} role="status">
            {Icon && <Icon size={16} aria-hidden="true" />}
            {copy.stateMessages[shown]}
          </div>
          <div className={styles.orderBody} aria-busy={shown === 1}>
            {shown === 1 ? (
              <div className={styles.skeleton} aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            ) : shown === 3 || shown === 4 ? (
              <div className={styles.recover}>
                <button
                  className={styles.control}
                  type="button"
                  onClick={() => {
                    if (shown === 4) {
                      setFilter('all');
                      setScenario(0);
                    } else setPending(true);
                  }}
                >
                  {shown === 3 ? copy.retry : copy.showAll}
                </button>
              </div>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th scope="col">{copy.order}</th>
                    <th scope="col">{copy.status}</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((order) => (
                    <tr key={order.id}>
                      <td>
                        <bdi>{order.id}</bdi>
                      </td>
                      <td>{order.shipped ? copy.shipped : copy.pending}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
          {shown === 5 && (
            <button className={styles.control} type="button" onClick={() => setPending(true)}>
              {copy.reconnect}
            </button>
          )}
        </div>
      </BrowserFrame>
    </div>
  );
}
