'use client';

import {useEffect} from 'react';
import {hasAnalyticsConsent, watchAnalyticsConsent} from './analytics-consent';

const scriptId = 'microsoft-clarity';
const tagUrl = 'https://www.clarity.ms/tag/zqkd2zlkuo';

type ConsentCommand = ['consentv2', {ad_Storage: 'denied'; analytics_Storage: 'granted' | 'denied'}];
type Clarity = ((...command: ConsentCommand) => void) & {q?: ConsentCommand[]};

function clarityConsent(analytics: 'granted' | 'denied'): ConsentCommand {
  return ['consentv2', {ad_Storage: 'denied', analytics_Storage: analytics}];
}

export function MicrosoftClarity() {
  useEffect(() => {
    const browser = window as Window & {clarity?: Clarity};
    let cancelIdle: (() => void) | undefined;

    function loadTag() {
      cancelIdle = undefined;
      if (!hasAnalyticsConsent() || document.getElementById(scriptId)) return;

      const queue: ConsentCommand[] = [];
      browser.clarity ??= Object.assign(
        (...command: ConsentCommand) => {
          queue.push(command);
        },
        {q: queue},
      );
      browser.clarity(...clarityConsent('granted'));

      const script = document.createElement('script');
      script.id = scriptId;
      script.async = true;
      script.src = tagUrl;
      document.head.append(script);
    }

    function scheduleTag() {
      if (cancelIdle) return;
      if (typeof window.requestIdleCallback === 'function') {
        const id = window.requestIdleCallback(loadTag);
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = window.setTimeout(loadTag, 0);
        cancelIdle = () => window.clearTimeout(id);
      }
    }

    function cancelPendingTag() {
      window.removeEventListener('load', scheduleTag);
      cancelIdle?.();
      cancelIdle = undefined;
    }

    function syncConsent() {
      const tag = document.getElementById(scriptId);
      if (!hasAnalyticsConsent()) {
        cancelPendingTag();
        if (tag) {
          try {
            browser.clarity?.(...clarityConsent('denied'));
          } finally {
            // Denial alone allows Clarity to continue in cookieless mode.
            tag.remove();
            window.location.reload();
          }
        }
        return;
      }

      if (tag) return;
      if (document.readyState === 'complete') scheduleTag();
      else window.addEventListener('load', scheduleTag, {once: true});
    }

    const unwatch = watchAnalyticsConsent(syncConsent);
    syncConsent();
    return () => {
      unwatch();
      cancelPendingTag();
    };
  }, []);

  return null;
}
