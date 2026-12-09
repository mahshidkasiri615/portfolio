'use client';

import {useEffect, useRef, useState} from 'react';
import {Check, Globe2} from 'lucide-react';
import {AnimatePresence, motion, useReducedMotion} from 'motion/react';
import {usePathname, useRouter} from 'next/navigation';
import {isRTL, languageNames, locales, type Locale} from '@/i18n/routing';
import {saveLocaleScroll} from '@/lib/locale-scroll';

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
      <select value={locale} onChange={(event) => {
        const next = locales.find(option => option === event.currentTarget.value);
        if (!next || next === locale) return;
        switchLocale(next, pathname, router);
        onNavigate();
      }}>
        {locales.map(option => <option key={option} value={option} lang={option}>
          {languageNames[option]}
        </option>)}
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
  const reduced = useReducedMotion();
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
        aria-controls="locale-options"
        onClick={() => setOpen(!open)}
      >
        <Globe2
          className="language-globe"
          size={17}
          strokeWidth={1.6}
          aria-hidden="true"
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul
            id="locale-options"
            className="locale-options"
            aria-label={label}
            data-lenis-prevent
            initial={{opacity: reduced ? 1 : 0, y: reduced ? 0 : -5}}
            animate={{opacity: 1, y: 0}}
            exit={{opacity: 0}}
            transition={{duration: reduced ? 0 : 0.16}}
          >
            {locales.map((next) => (
              <li key={next}>
                <a
                  href={localized(next)}
                  hrefLang={next}
                  aria-current={locale === next ? 'page' : undefined}
                  onClick={(event) => {
                    if (
                      event.button !== 0 ||
                      event.metaKey ||
                      event.ctrlKey ||
                      event.shiftKey ||
                      event.altKey
                    ) {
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
                  {locale === next && (
                    <motion.span
                      initial={{opacity: 0, scale: 0.65}}
                      animate={{opacity: 1, scale: 1}}
                      transition={{duration: reduced ? 0 : 0.2}}
                    >
                      <Check size={15} />
                    </motion.span>
                  )}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}
