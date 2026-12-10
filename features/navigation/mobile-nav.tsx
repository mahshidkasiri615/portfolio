'use client';

import {useEffect, useId, useRef, useState} from 'react';
import {createPortal} from 'react-dom';
import {Menu, X} from 'lucide-react';
import type {Locale} from '@/i18n/routing';
import {LanguageSelect} from './language-picker';
import {SectionNavigation} from './section-navigation';
import {ThemeToggle} from '@/features/theme/theme-toggle';

type Link = {id: string; label: string};
type Labels = {
  menu: string;
  closeMenu: string;
  home: string;
  language: string;
  darkTheme: string;
  contact: string;
};

export function MobileNav({locale, labels, links}: {locale: Locale; labels: Labels; links: Link[]}) {
  const [open, setOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const drawerId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.documentElement.classList.add('nav-open');
    closeRef.current?.focus();
    function onKey(event: KeyboardEvent) {
      if (event.key === 'Escape') close();
    }
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previous;
      document.documentElement.classList.remove('nav-open');
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  function close() {
    setOpen(false);
    queueMicrotask(() => triggerRef.current?.focus());
  }

  const drawer = hasOpened
    ? createPortal(
        <div className="nav-drawer-root" data-open={open || undefined}>
          <button
            type="button"
            className="nav-drawer-backdrop"
            tabIndex={-1}
            aria-hidden="true"
            onClick={close}
          />
          <aside
            id={drawerId}
            className="nav-drawer"
            role="dialog"
            aria-modal="true"
            aria-label={labels.menu}
            {...(!open ? {inert: true} : {})}
            data-lenis-prevent
          >
            <div className="nav-drawer-top">
              <p className="nav-drawer-title">{labels.menu}</p>
              <button
                ref={closeRef}
                type="button"
                className="nav-drawer-close"
                aria-label={labels.closeMenu}
                onClick={close}
              >
                <X size={20} strokeWidth={1.7} aria-hidden="true" />
              </button>
            </div>

            <SectionNavigation
              className="nav-drawer-links"
              label={labels.home}
              links={links}
              onNavigate={close}
            />

            <div className="nav-drawer-footer">
              <div className="nav-drawer-preferences">
                <LanguageSelect locale={locale} label={labels.language} onNavigate={close} />
                <ThemeToggle label={labels.darkTheme} />
              </div>
              <div className="nav-drawer-contact-row">
                <a href="#contact" className="nav-contact nav-drawer-contact" onClick={close}>
                  {labels.contact}
                </a>
              </div>
            </div>
          </aside>
        </div>,
        document.body,
      )
    : null;

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        className="nav-menu-toggle"
        aria-label={labels.menu}
        aria-expanded={open}
        aria-controls={drawerId}
        onClick={() => {
          setHasOpened(true);
          setOpen(true);
        }}
      >
        <Menu size={20} strokeWidth={1.7} aria-hidden="true" />
      </button>
      {drawer}
    </>
  );
}
