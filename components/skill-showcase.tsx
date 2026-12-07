'use client';

import {useEffect, useId, useRef, useState, type KeyboardEvent} from 'react';
import {motion, useReducedMotion} from 'motion/react';
import {
  ArrowDownUp, ArrowUpRight, AudioLines, Cable, Check, ChevronRight, Circle, Keyboard,
  Laptop, MonitorSmartphone, Package, Redo2, RotateCcw, Search, Sun, Table2, Waypoints,
} from 'lucide-react';
import {ShaderLight} from './sculpture';
import styles from './skill-showcase.module.css';

const demos = [
  {id: 'inventory', icon: Table2},
  {id: 'workflow', icon: Waypoints},
  {id: 'layout', icon: MonitorSmartphone},
  {id: 'motion', icon: AudioLines},
  {id: 'light', icon: Sun},
] as const;

const products = [
  {id: 'HB-104', name: 'USB-C Hub', price: 39, quantity: 2, icon: Laptop},
  {id: 'AD-215', name: 'HDMI Adapter', price: 18, quantity: 1, icon: Cable},
  {id: 'KB-306', name: 'Key Switch', price: 6, quantity: 4, icon: Keyboard},
  {id: 'CB-408', name: 'Audio Cable', price: 12, quantity: 3, icon: AudioLines},
] as const;

type Demo = (typeof demos)[number]['id'];
type Labels = Record<string, string>;

export function SkillShowcase({locale, rtl, labels}: {locale: string; rtl: boolean; labels: Labels}) {
  const [active, setActive] = useState<Demo>('inventory');
  const baseId = useId();
  const tabRefs = useRef<Partial<Record<Demo, HTMLButtonElement>>>({});

  function navigate(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const last = demos.length - 1;
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    const previous = rtl ? 'ArrowRight' : 'ArrowLeft';
    let target: number;
    switch (event.key) {
      case 'Home': target = 0; break;
      case 'End': target = last; break;
      case next:
      case 'ArrowDown': target = (index + 1) % demos.length; break;
      case previous:
      case 'ArrowUp': target = (index + last) % demos.length; break;
      default: return;
    }

    event.preventDefault();
    const {id} = demos[target];
    setActive(id);
    tabRefs.current[id]?.focus();
  }

  return (
    <div className={styles.shell}>
      <div className={styles.tabs} role="tablist" aria-label={labels.tabs}>
        {demos.map(({id, icon: Icon}, index) => (
          <button key={id} type="button" role="tab" className={styles.tab}
            id={`${baseId}-tab-${id}`} aria-controls={`${baseId}-panel-${id}`}
            aria-selected={id === active} tabIndex={id === active ? 0 : -1}
            onClick={() => setActive(id)} onKeyDown={event => navigate(event, index)}
            ref={element => {if (element) tabRefs.current[id] = element;}}>
            <span className={styles.tabIcon}><Icon size={20} strokeWidth={1.6} aria-hidden="true"/></span>
            <span>{labels[id]}</span>
            <ChevronRight className={`${styles.tabArrow} directional`} size={16} aria-hidden="true"/>
          </button>
        ))}
      </div>
      {demos.map(({id}) => (
        <div key={id} role="tabpanel" className={styles.panel} hidden={id !== active}
          id={`${baseId}-panel-${id}`} aria-labelledby={`${baseId}-tab-${id}`}>
          <p className={styles.instruction}>{labels[`${id}Hint`]}</p>
          {id === 'inventory' && <Inventory labels={labels} locale={locale}/>}
          {id === 'workflow' && <Workflow labels={labels}/>}
          {id === 'layout' && <Layout labels={labels} locale={locale}/>}
          {id === 'motion' && <Spring labels={labels} locale={locale}/>}
          {id === 'light' && active === id && <Lighting labels={labels}/>}
        </div>
      ))}
    </div>
  );
}

function Inventory({labels, locale}: {labels: Labels; locale: string}) {
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState<'none' | 'ascending' | 'descending'>('none');
  const [quantities, setQuantities] = useState<Record<string, string>>({});
  const currency = new Intl.NumberFormat(locale, {style: 'currency', currency: 'USD'});
  const term = query.trim().toLowerCase();
  const rows = products.filter(product => `${product.name} ${product.id}`.toLowerCase().includes(term));
  if (sort !== 'none') rows.sort((a, b) => a.name.localeCompare(b.name) * (sort === 'ascending' ? 1 : -1));
  const quantity = (product: (typeof products)[number]) => quantities[product.id] ?? String(product.quantity);
  const total = products.reduce((sum, product) => sum + Number(quantity(product)) * product.price, 0);

  return <>
    <div className={styles.toolbar}>
      <label className={styles.search}>
        <Search size={16} aria-hidden="true"/>
        <input aria-label={labels.filter} placeholder={labels.filter} value={query} onChange={event => setQuery(event.target.value)}/>
      </label>
      <button className={styles.control} type="button" onClick={() => {setQuantities({}); setQuery(''); setSort('none');}}>
        <RotateCcw size={15} aria-hidden="true"/>{labels.reset}
      </button>
    </div>
    <div className={styles.tableFrame}>
      <table className={styles.table}>
        <thead><tr>
          <th scope="col" aria-sort={sort}>
            <button type="button" aria-label={`${labels.sort} · ${labels.item}`}
              onClick={() => setSort(sort === 'ascending' ? 'descending' : 'ascending')}>
              {labels.item}<ArrowDownUp size={14} aria-hidden="true"/>
            </button>
          </th>
          <th scope="col">{labels.unit}</th>
          <th scope="col">{labels.quantity}</th>
        </tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={3}>{labels.empty}</td></tr>}
          {rows.map(product => <tr key={product.id}>
            <td><bdi>{product.name}</bdi><small><bdi>{product.id}</bdi></small></td>
            <td><bdi>{currency.format(product.price)}</bdi></td>
            <td>
              <input className={styles.quantity} type="number" min={0} max={99} inputMode="numeric"
                aria-label={`${labels.quantity} · ${product.name}`} value={quantity(product)}
                onChange={event => {
                  const {value, valueAsNumber} = event.target;
                  if (value !== '' && !Number.isInteger(valueAsNumber)) return;
                  const next = value === '' ? '' : String(Math.max(0, Math.min(99, valueAsNumber)));
                  setQuantities(previous => ({...previous, [product.id]: next}));
                }}/>
            </td>
          </tr>)}
        </tbody>
      </table>
    </div>
    <div className={styles.total}><span id="demo-order-total">{labels.total}</span>
      <output aria-labelledby="demo-order-total"><bdi>{currency.format(total)}</bdi></output>
    </div>
  </>;
}

type Stage = 'draft' | 'review' | 'revision' | 'approved';

function Workflow({labels}: {labels: Labels}) {
  const [stage, setStage] = useState<Stage>('draft');
  const position = stage === 'approved' ? 2 : stage === 'review' ? 1 : 0;
  const states = [labels.stage1, labels.stage2, labels.approved];
  const feedback = stage === 'revision' ? labels.revision : states[position];

  return <div className={styles.workflow}>
    <div className={styles.document}>
      <span className={styles.tabIcon}><Package size={22} strokeWidth={1.6} aria-hidden="true"/></span>
      <span><strong>{labels.order}</strong><small><bdi>PO-1048</bdi></small></span>
      <span className={styles.status} role="status">{feedback}</span>
    </div>
    <ol className={styles.steps}>
      {states.map((label, index) => (
        <li key={index} aria-current={position === index ? 'step' : undefined} data-done={index < position}>
          <span>{index < position ? <Check size={16} aria-hidden="true"/> : <Circle size={15} aria-hidden="true"/>}</span>
          {index === 0 && stage === 'revision' ? feedback : label}
        </li>
      ))}
    </ol>
    <div className={styles.toolbar}>
      {position === 0 && <button className="primary" type="button" onClick={() => setStage('review')}>
        {stage === 'revision' ? labels.resubmit : labels.submit}<ArrowUpRight size={16} className="directional" aria-hidden="true"/>
      </button>}
      {stage === 'review' && <>
        <button className="primary" type="button" onClick={() => setStage('approved')}><Check size={16} aria-hidden="true"/>{labels.approve}</button>
        <button className={styles.control} type="button" onClick={() => setStage('revision')}><Redo2 size={16} className="directional" aria-hidden="true"/>{labels.revise}</button>
      </>}
      <button className={styles.control} type="button" disabled={stage === 'draft'} onClick={() => setStage('draft')}>
        <RotateCcw size={15} aria-hidden="true"/>{labels.reset}
      </button>
    </div>
  </div>;
}

function Layout({labels, locale}: {labels: Labels; locale: string}) {
  const [width, setWidth] = useState(900);
  const [measuredWidth, setMeasuredWidth] = useState<number>();
  const preview = useRef<HTMLDivElement>(null);
  const displayWidth = `${new Intl.NumberFormat(locale).format(measuredWidth ?? width)} px`;

  useEffect(() => {
    const element = preview.current;
    if (!element) return;
    const observer = new ResizeObserver(([entry]) => {
      const size = entry.borderBoxSize[0].inlineSize;
      if (size > 0) setMeasuredWidth(Math.round(size));
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <>
    <div className={styles.presets}>
      <button className={styles.control} type="button" aria-pressed={width === 220} onClick={() => setWidth(220)}>{labels.compact}</button>
      <button className={styles.control} type="button" aria-pressed={width === 900} onClick={() => setWidth(900)}>{labels.wide}</button>
      <label className={styles.slider}>
        <span>{labels.width} <bdi>{displayWidth}</bdi></span>
        <input type="range" min={220} max={900} step={5} value={width} onChange={event => setWidth(Number(event.target.value))}/>
      </label>
    </div>
    <div ref={preview} className={styles.device} style={{width}}>
      <div className={styles.deviceBar}><span/><span/><span/></div>
      <div className={styles.deviceContent}>
        {products.slice(0, 3).map(({id, icon: Icon, name}) => (
          <div className={styles.previewCard} key={id}>
            <Icon size={22} strokeWidth={1.55} aria-hidden="true"/>
            <strong><bdi>{name}</bdi></strong><small><bdi>{id}</bdi></small>
          </div>
        ))}
      </div>
    </div>
  </>;
}

function Spring({labels, locale}: {labels: Labels; locale: string}) {
  const [stiffness, setStiffness] = useState(240);
  const [damping, setDamping] = useState(13);
  const [end, setEnd] = useState(false);
  const reduced = useReducedMotion();
  const number = new Intl.NumberFormat(locale);

  return <>
    <div className={styles.motionSpace} aria-hidden="true">
      <div className={styles.track}>
        <motion.span className={styles.orb} animate={{insetInlineStart: end ? '100%' : '0%'}}
          transition={reduced ? {duration: 0} : {type: 'spring', stiffness, damping}}/>
      </div>
    </div>
    <div className={styles.springControls}>
      <label className={styles.slider}><span>{labels.stiffness} <bdi>{number.format(stiffness)}</bdi></span>
        <input type="range" min={100} max={450} step={5} value={stiffness} onChange={event => setStiffness(Number(event.target.value))}/>
      </label>
      <label className={styles.slider}><span>{labels.damping} <bdi>{number.format(damping)}</bdi></span>
        <input type="range" min={8} max={35} value={damping} onChange={event => setDamping(Number(event.target.value))}/>
      </label>
      <button className="primary" type="button" onClick={() => setEnd(!end)}>{labels.playMotion}</button>
    </div>
  </>;
}

function Lighting({labels}: {labels: Labels}) {
  const [alternate, setAlternate] = useState(false);

  return <>
    <div className={styles.lightSpace}><ShaderLight alternate={alternate}/></div>
    <div className={styles.toolbar}>
      <button className={styles.control} type="button" aria-pressed={!alternate} onClick={() => setAlternate(false)}>{labels.soft}</button>
      <button className={styles.control} type="button" aria-pressed={alternate} onClick={() => setAlternate(true)}>{labels.bright}</button>
    </div>
  </>;
}
