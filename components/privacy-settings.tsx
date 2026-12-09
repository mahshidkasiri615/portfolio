'use client';

import {useId, useRef, useState, useSyncExternalStore} from 'react';
import {Check, ShieldOff, X} from 'lucide-react';
import {hasAnalyticsConsent, saveAnalyticsConsent, watchAnalyticsConsent} from '@/lib/analytics-consent';
import type {PrivacyCopy} from '@/lib/privacy-copy';
import styles from './privacy-settings.module.css';

export function PrivacySettings({copy}: {copy: PrivacyCopy}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  const [failed, setFailed] = useState(false);
  const granted = useSyncExternalStore(watchAnalyticsConsent, hasAnalyticsConsent, () => false);

  function openSettings() {
    setFailed(false);
    dialog.current?.showModal();
  }

  return (
    <>
      <button type="button" className={styles.trigger} data-privacy-trigger aria-haspopup="dialog" onClick={openSettings}>
        {copy.label}
      </button>
      <dialog ref={dialog} className={styles.dialog} aria-labelledby={titleId} aria-describedby={descriptionId} data-lenis-prevent>
        <form method="dialog" className={styles.heading}>
          <h2 id={titleId}>{copy.title}</h2>
          <button type="submit" className={styles.close} aria-label={copy.close}>
            <X size={18} strokeWidth={1.7} aria-hidden="true"/>
          </button>
        </form>
        <p id={descriptionId}>{copy.description}</p>
        <a href="https://privacy.microsoft.com/privacystatement" target="_blank" rel="noreferrer">{copy.policy}</a>
        <p role="status" className={styles.status} data-enabled={granted && !failed ? true : undefined}>
          {failed ? copy.error : granted ? copy.enabled : copy.disabled}
        </p>
        <div className={styles.actions}>
          <button type="button" onClick={() => setFailed(!saveAnalyticsConsent(true))}>
            <span className={styles.actionIcon}><Check size={17} aria-hidden="true"/></span>
            <span>{copy.allow}</span>
          </button>
          <button type="button" onClick={() => setFailed(!saveAnalyticsConsent(false))}>
            <span className={styles.actionIcon}><ShieldOff size={17} aria-hidden="true"/></span>
            <span>{copy.deny}</span>
          </button>
        </div>
      </dialog>
    </>
  );
}
