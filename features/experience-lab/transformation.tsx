import {useState} from 'react';
import {ArrowUpRight} from 'lucide-react';
import {BrowserFrame, ProductArt, type DemoProps} from './ui';
import {lab as styles} from './lab-styles';

export function Transformation({copy}: DemoProps) {
  const [mix, setMix] = useState(55);
  const [details, setDetails] = useState(false);
  const renderPage = (after: boolean) => (
    <div className={styles.storefront} data-after={after} aria-hidden="true">
      <div className={styles.storeIntro}>
        <span className={styles.storeBrand}>AUREL / 01</span>
        <strong>{copy.audio}</strong>
        <p>{copy.productText}</p>
        <span className={styles.storeCta}>
          {copy.buy} <ArrowUpRight size={13} />
        </span>
      </div>
      <ProductArt />
    </div>
  );
  return (
    <div className={styles.demoStack}>
      <p className="sr-only">
        {copy.audio}. {copy.productText}
      </p>
      <BrowserFrame address="aurel / studio-01">
        <div className={styles.wipe}>
          {renderPage(false)}
          <div className={styles.wipeAfter} style={{clipPath: `inset(0 ${100 - mix}% 0 0)`}}>
            {renderPage(true)}
          </div>
          <span className={styles.afterLabel}>{copy.after}</span>
          <span className={styles.beforeLabel}>{copy.before}</span>
          <span className={styles.wipeLine} style={{left: mix + '%'}} aria-hidden="true">
            <i>‹ ›</i>
          </span>
          <input
            dir="ltr"
            aria-label={copy.compare}
            className={styles.wipeRange}
            type="range"
            min={0}
            max={100}
            value={mix}
            onChange={(event) => setMix(event.currentTarget.valueAsNumber)}
          />
        </div>
      </BrowserFrame>
      <div className={styles.toolbar}>
        <button className={styles.control} type="button" onClick={() => setMix(0)} aria-pressed={mix === 0}>
          {copy.before}
        </button>
        <button
          className={styles.control}
          type="button"
          onClick={() => setMix(100)}
          aria-pressed={mix === 100}
        >
          {copy.after}
        </button>
        <button
          className={styles.control}
          type="button"
          onClick={() => setDetails((value) => !value)}
          aria-expanded={details}
        >
          {copy.productInfo}
        </button>
      </div>
      <p className={styles.note} hidden={!details}>
        {copy.productDetails}
      </p>
    </div>
  );
}
