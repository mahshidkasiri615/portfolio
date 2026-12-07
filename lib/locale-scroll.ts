export const LOCALE_SCROLL_KEY = 'portfolio:locale-scroll';

export function saveLocaleScroll() {
  try {
    sessionStorage.setItem(LOCALE_SCROLL_KEY, String(window.scrollY));
  } catch {
    /* private mode / blocked storage */
  }
}

export function takeLocaleScroll() {
  try {
    const raw = sessionStorage.getItem(LOCALE_SCROLL_KEY);
    if (raw == null) return null;
    sessionStorage.removeItem(LOCALE_SCROLL_KEY);
    const y = Number(raw);
    return Number.isFinite(y) ? Math.max(0, y) : null;
  } catch {
    return null;
  }
}
