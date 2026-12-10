'use client';

import {useRef, useState, type FormEvent} from 'react';
import {ArrowUpRight, CheckCircle2, LoaderCircle, Send} from 'lucide-react';
import {contactLimits} from './contact-message';

type Labels = Record<
  | 'write'
  | 'senderName'
  | 'message'
  | 'send'
  | 'sending'
  | 'sent'
  | 'invalid'
  | 'failed'
  | 'continueTelegram'
  | 'telegramHint',
  string
> & {email: string};

const fieldClass =
  'w-full min-w-0 min-h-[3.1rem] rounded-[.72rem] border border-line bg-[color-mix(in_srgb,var(--bg)_75%,var(--panel))] px-[.85rem] py-[.65rem] font-inherit text-base font-normal text-ink focus:border-accent focus:outline focus:outline-1 focus:outline-offset-1 focus:outline-accent';

export function ContactForm({
  labels,
  telegram,
  emailEnabled,
}: {
  labels: Labels;
  telegram: string;
  emailEnabled: boolean;
}) {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'invalid' | 'failed'>('idle');
  const [draftLink, setDraftLink] = useState('');
  const lastAttempt = useRef<{content: string; id: string} | null>(null);
  const submitting = useRef(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const name = String(data.get('name') ?? '').trim();
    const email = String(data.get('email') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    const website = String(data.get('website') ?? '');
    if (!name || !message) {
      setStatus('invalid');
      form.querySelector<HTMLElement>(name ? 'textarea' : '[name=name]')?.focus();
      return;
    }

    const sender = email ? `${name}\n${email}` : name;
    const text = `${sender}\n\n${message}`;
    const draft = `${telegram}?text=${encodeURIComponent(text)}`;
    if (!emailEnabled) {
      window.open(draft, '_blank', 'noopener,noreferrer');
      return;
    }

    const content = JSON.stringify({name, email, message, website});
    if (lastAttempt.current?.content !== content) {
      lastAttempt.current = {content, id: crypto.randomUUID()};
    }

    const {id} = lastAttempt.current;
    submitting.current = true;
    setStatus('sending');
    setDraftLink(draft);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({name, email, message, website, id}),
      });
      if (response.ok) {
        lastAttempt.current = null;
        form.reset();
        setStatus('sent');
      } else {
        setStatus('failed');
      }
    } catch {
      setStatus('failed');
    } finally {
      submitting.current = false;
    }
  }

  const pending = status === 'sending';

  return (
    <form
      className="contact-form relative min-w-0 self-center rounded-[1.25rem] border border-line bg-[radial-gradient(ellipse_at_75%_0%,color-mix(in_srgb,var(--accent)_8%,transparent),transparent_58%),var(--panel)] p-[clamp(1.05rem,2.2vw,1.65rem)] shadow-[inset_0_1px_0_color-mix(in_srgb,var(--accent)_13%,transparent),0_1rem_2.8rem_-1.6rem_#21122855]"
      aria-labelledby="contact-form-title"
      data-clarity-mask="true"
      onSubmit={submit}
      onChange={() => {
        if (!submitting.current) setStatus('idle');
      }}
    >
      <h3 id="contact-form-title" className="mb-[.85rem] text-[clamp(1.15rem,2.2vw,1.5rem)] font-semibold">
        {labels.write}
      </h3>
      <fieldset disabled={pending} className="grid min-w-0 gap-[.85rem]">
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,13rem),1fr))] gap-4">
          <label className="grid min-w-0 gap-[.45rem] text-[.86rem] font-bold">
            <span>{labels.senderName}</span>
            <input className={fieldClass} name="name" autoComplete="name" dir="auto" maxLength={contactLimits.name} required />
          </label>
          {emailEnabled && (
            <label className="grid min-w-0 gap-[.45rem] text-[.86rem] font-bold">
              <span>{labels.email}</span>
              <input
                className={fieldClass}
                name="email"
                type="email"
                autoComplete="email"
                dir="ltr"
                maxLength={contactLimits.email}
                required
              />
            </label>
          )}
        </div>
        <label className="grid min-w-0 gap-[.45rem] text-[.86rem] font-bold">
          <span>{labels.message}</span>
          <textarea
            className={`${fieldClass} min-h-[8.1rem] resize-y leading-[1.65]`}
            name="message"
            rows={5}
            dir="auto"
            maxLength={contactLimits.message}
            required
          />
        </label>
        {emailEnabled && (
          <div className="absolute h-px w-px overflow-hidden [clip-path:inset(50%)]" aria-hidden="true">
            <input name="website" tabIndex={-1} autoComplete="off" aria-label="Website" />
          </div>
        )}
      </fieldset>
      <div className="mt-4 flex flex-wrap items-center gap-[.7rem_1rem]">
        <button type="submit" className="primary shrink-0" disabled={pending}>
          {emailEnabled ? (pending ? labels.sending : labels.send) : labels.continueTelegram}
          {pending ? (
            <LoaderCircle className="contact-spinner" size={17} aria-hidden="true" />
          ) : (
            <Send className="directional" size={17} strokeWidth={1.7} aria-hidden="true" />
          )}
        </button>
        {!emailEnabled && <p className="text-[.8rem] text-muted">{labels.telegramHint}</p>}
      </div>
      <div
        className="mt-4 flex flex-wrap items-center gap-[.35rem_1rem] text-[.86rem] empty:mt-0 empty:hidden"
        role="status"
        aria-atomic="true"
      >
        {status === 'sent' && (
          <p className="inline-flex items-center gap-[.45rem] text-accent" data-result="success">
            <CheckCircle2 size={17} aria-hidden="true" />
            {labels.sent}
          </p>
        )}
        {status === 'invalid' && (
          <p
            className="inline-flex items-center gap-[.45rem] text-[var(--theme-light,#9b3353)_var(--theme-dark,#ffc0cf)]"
            data-result="error"
          >
            {labels.invalid}
          </p>
        )}
        {status === 'failed' && (
          <>
            <p
              className="inline-flex items-center gap-[.45rem] text-[var(--theme-light,#9b3353)_var(--theme-dark,#ffc0cf)]"
              data-result="error"
            >
              {labels.failed}
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-[.45rem] border-0 bg-transparent p-0 text-accent underline underline-offset-[.2em]"
              onClick={() => window.open(draftLink, '_blank', 'noopener,noreferrer')}
            >
              {labels.continueTelegram}
              <ArrowUpRight size={15} className="directional" aria-hidden="true" />
            </button>
          </>
        )}
      </div>
    </form>
  );
}
