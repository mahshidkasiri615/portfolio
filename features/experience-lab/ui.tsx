import type {ReactNode} from 'react';
import {RotateCcw} from 'lucide-react';
import Image from 'next/image';
import type {LabCopy} from './copy';
import {lab as styles} from './lab-styles';

export type DemoProps = {copy: LabCopy};

export function BrowserFrame({
  children,
  address,
  className = '',
}: {
  children: ReactNode;
  address: string;
  className?: string;
}) {
  return (
    <div className={styles.browser + ' ' + className}>
      <div className={styles.chrome} dir="ltr">
        <span aria-hidden="true" />
        <bdi>{address}</bdi>
      </div>
      {children}
    </div>
  );
}

export function Reset({label, onClick}: {label: string; onClick: () => void}) {
  return (
    <button className={styles.control} type="button" onClick={onClick}>
      <RotateCcw size={14} aria-hidden="true" />
      {label}
    </button>
  );
}

export function ProductArt({className = ''}: {className?: string}) {
  return (
    <Image
      className={styles.productArt + ' ' + className}
      src="/lab-headphones.webp"
      alt=""
      width={528}
      height={440}
      sizes="(max-width: 760px) 55vw, 360px"
    />
  );
}
