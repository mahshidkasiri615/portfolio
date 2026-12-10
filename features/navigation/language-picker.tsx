'use client';

import {useEffect, useId, useRef, useState} from 'react';
import {Check, Globe2} from 'lucide-react';
import {usePathname, useRouter} from 'next/navigation';
import {isRTL, languageNames, locales, type Locale} from '@/i18n/routing';
import {saveLocaleScroll} from './locale-scroll';

type Props = {locale: Locale; label: string};

function switchLocale(next: Locale, pathname: string, router: ReturnType<typeof useRouter>) {
  document.cookie =
    'NEXT_LOCALE=' +
    next +
    '; Path=/; Max-Age=31536000; SameSite=Lax' +
    (location.protocol === 'https:' ? '; Secure' : '');
  saveLocaleScroll();
  const localized = pathname.replace(/^\/[^/]+/, '/' + next) + location.search + location.hash;
  router.replace(localized, {scroll: false});
}

export function LanguageSelect({locale, label, onNavigate}: Props & {onNavigate: () => void}) {
  const pathname = usePathname();
  const router = useRouter();

  return (
    <label className="nav-drawer-language">
      <span>{label}</span>
      <select
        value={locale}
        onChange={(event) => {
          const next = locales.find((option) => option === event.currentTarget.value);
          if (!next || next === locale) return;
          switchLocale(next, pathname, router);
          onNavigate();
        }}
      >
        {locales.map((option) => (
          <option key={option} value={option} lang={option}>
            {languageNames[option]}
          </option>
        ))}
      </select>
    </label>
  );
}

export function LanguagePicker({locale, label}: Props) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const container = useRef<HTMLDivElement>(null);
  const pathname = usePathname();
  const router = useRouter();
  const optionsId = useId();
  const localized = (next: Locale) => pathname.replace(/^\/[^/]+/, '/' + next);
  useEffect(() => {
    if (!open) return;
    function onPointer(event: PointerEvent) {
      if (!container.current?.contains(event.target as Node)) setOpen(false);
    }
    function onEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setOpen(false);
        trigger.current?.focus();
      }
    }
    document.addEventListener('pointerdown', onPointer);
    document.addEventListener('keydown', onEscape);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      document.removeEventListener('keydown', onEscape);
    };
  }, [open]);

  return (
    <div
      className="language"
      ref={container}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
    >
      <button
        ref={trigger}
        className="language-toggle"
        type="button"
        aria-label={label + ' · ' + languageNames[locale]}
        aria-expanded={open}
        aria-controls={optionsId}
        onClick={() => setOpen(!open)}
      >
        <Globe2 className="language-globe" size={17} strokeWidth={1.6} aria-hidden="true" />
      </button>
      <ul
        id={optionsId}
        className="locale-options"
        aria-label={label}
        hidden={!open}
        inert={!open}
        data-lenis-prevent
      >
        {locales.map((next) => (
          <li key={next}>
            <a
              href={localized(next)}
              hrefLang={next}
              aria-current={locale === next ? 'page' : undefined}
              onClick={(event) => {
                if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
                  return;
                }
                event.preventDefault();
                if (next === locale) {
                  setOpen(false);
                  return;
                }
                switchLocale(next, pathname, router);
                setOpen(false);
              }}
            >
              <span lang={next} dir={isRTL(next) ? 'rtl' : 'ltr'}>
                {languageNames[next]}
              </span>
              {locale === next && <Check className="locale-check" size={15} aria-hidden="true" />}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
