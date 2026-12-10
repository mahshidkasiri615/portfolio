const storageKey = 'portfolio:analytics-consent:v1';
const changeEvent = 'portfolio:analytics-consent-changed';

export function hasAnalyticsConsent() {
  try {
    return window.localStorage.getItem(storageKey) === 'granted';
  } catch {
    return false;
  }
}

export function saveAnalyticsConsent(granted: boolean) {
  try {
    window.localStorage.setItem(storageKey, granted ? 'granted' : 'denied');
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(changeEvent));
  return true;
}

export function watchAnalyticsConsent(onChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key === storageKey || event.key === null) onChange();
  }

  window.addEventListener(changeEvent, onChange);
  window.addEventListener('storage', onStorage);
  window.addEventListener('pageshow', onChange);
  return () => {
    window.removeEventListener(changeEvent, onChange);
    window.removeEventListener('storage', onStorage);
    window.removeEventListener('pageshow', onChange);
  };
}
