'use client';

import {useId, useRef, useState, useSyncExternalStore} from 'react';
import {Check, ShieldOff, X} from 'lucide-react';
import {hasAnalyticsConsent, saveAnalyticsConsent, watchAnalyticsConsent} from './analytics-consent';
import type {PrivacyCopy} from './privacy-copy';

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
      <button
        type="button"
        className="justify-self-center min-w-0 min-h-[var(--nav-control-h)] px-3 py-1 border border-line rounded-[var(--nav-control-r)] bg-[var(--nav-chip)] text-muted text-[.78rem] font-bold leading-[1.35] [overflow-wrap:anywhere] hover:bg-[var(--nav-hover)] hover:text-ink"
        data-privacy-trigger
        aria-haspopup="dialog"
        onClick={openSettings}
      >
        {copy.label}
      </button>
      <dialog
        ref={dialog}
        className="inset-0 m-auto w-[min(33rem,calc(100%-2rem))] max-h-[calc(100%-2rem)] p-[clamp(1.2rem,5vw,2rem)] border border-line rounded-[1.35rem] bg-panel text-ink shadow-[0_1.25rem_4rem_#160d2145] [overscroll-behavior:contain] [&::backdrop]:bg-[#160d218f] [&::backdrop]:backdrop-blur-[4px]"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        data-lenis-prevent
      >
        <form method="dialog" className="flex items-center gap-x-4 gap-y-3 mb-[.85rem] [direction:ltr]">
          <h2
            id={titleId}
            className="m-0 flex-auto min-w-0 text-[clamp(1.2rem,3.6vw,1.55rem)] font-[650] leading-none tracking-normal [overflow-wrap:anywhere] text-start rtl:[direction:rtl]"
          >
            {copy.title}
          </h2>
          <button
            type="submit"
            className="grid place-items-center shrink-0 self-center size-[1.9rem] border border-[color-mix(in_srgb,var(--line)_80%,transparent)] rounded-[.55rem] text-muted bg-[linear-gradient(160deg,color-mix(in_srgb,var(--panel)_55%,transparent),color-mix(in_srgb,var(--nav-chip)_45%,transparent))] shadow-[inset_0_1px_0_color-mix(in_srgb,#fff_14%,transparent)] backdrop-blur-[12px] transition-[background,color,border-color] duration-200 hover:border-[color-mix(in_srgb,var(--accent)_35%,var(--line))] hover:bg-[linear-gradient(160deg,color-mix(in_srgb,var(--panel)_70%,transparent),color-mix(in_srgb,var(--nav-hover)_55%,transparent))] hover:text-ink"
            aria-label={copy.close}
          >
            <X size={18} strokeWidth={1.7} aria-hidden="true" />
          </button>
        </form>
        <p id={descriptionId} className="text-muted">
          {copy.description}
        </p>
        <a
          href="https://privacy.microsoft.com/privacystatement"
          target="_blank"
          rel="noreferrer"
          className="inline-block my-3 mb-4 text-accent underline underline-offset-[.2em]"
        >
          {copy.policy}
        </a>
        <p
          role="status"
          className="flex items-baseline gap-[.45rem] text-[.8rem] font-[650] before:content-[''] before:shrink-0 before:size-[.45rem] before:rounded-full before:bg-muted data-enabled:before:bg-accent"
          data-enabled={granted && !failed ? true : undefined}
        >
          {failed ? copy.error : granted ? copy.enabled : copy.disabled}
        </p>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,10rem),1fr))] gap-[.65rem] mt-4">
          <button
            type="button"
            className="flex items-center gap-[.65rem] min-h-[3.25rem] px-[.65rem] py-2 border border-line rounded-[.85rem] bg-[var(--nav-chip)] text-ink text-start text-[.85rem] font-[720] leading-[1.4] [overflow-wrap:anywhere] transition-[background,border-color] duration-200 hover:border-accent hover:bg-[var(--nav-hover)]"
            onClick={() => setFailed(!saveAnalyticsConsent(true))}
          >
            <span className="grid place-items-center shrink-0 size-[1.9rem] rounded-[.55rem] bg-panel text-accent">
              <Check size={17} aria-hidden="true" />
            </span>
            <span>{copy.allow}</span>
          </button>
          <button
            type="button"
            className="flex items-center gap-[.65rem] min-h-[3.25rem] px-[.65rem] py-2 border border-line rounded-[.85rem] bg-[var(--nav-chip)] text-ink text-start text-[.85rem] font-[720] leading-[1.4] [overflow-wrap:anywhere] transition-[background,border-color] duration-200 hover:border-accent hover:bg-[var(--nav-hover)]"
            onClick={() => setFailed(!saveAnalyticsConsent(false))}
          >
            <span className="grid place-items-center shrink-0 size-[1.9rem] rounded-[.55rem] bg-panel text-accent">
              <ShieldOff size={17} aria-hidden="true" />
            </span>
            <span>{copy.deny}</span>
          </button>
        </div>
      </dialog>
    </>
  );
}
