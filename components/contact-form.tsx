'use client';

import {useRef, useState, type FormEvent} from 'react';
import {ArrowUpRight, CheckCircle2, LoaderCircle, Send} from 'lucide-react';
import {contactLimits} from '@/lib/contact-message';

type Labels = Record<
  'write' | 'senderName' | 'message' | 'send' | 'sending' | 'sent' | 'invalid' |
  'failed' | 'continueTelegram' | 'telegramHint',
  string
> & {email: string};

export function ContactForm({
  labels, telegram, emailEnabled,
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
    <form className="contact-form" aria-labelledby="contact-form-title" data-clarity-mask="true" onSubmit={submit}
      onChange={() => {if (!submitting.current) setStatus('idle');}}>
      <h3 id="contact-form-title">{labels.write}</h3>
      <fieldset disabled={pending}>
        <div className="contact-fields">
          <label>
            <span>{labels.senderName}</span>
            <input name="name" autoComplete="name" dir="auto" maxLength={contactLimits.name} required/>
          </label>
          {emailEnabled && <label>
            <span>{labels.email}</span>
            <input name="email" type="email" autoComplete="email" dir="ltr" maxLength={contactLimits.email} required/>
          </label>}
        </div>
        <label>
          <span>{labels.message}</span>
          <textarea name="message" rows={5} dir="auto" maxLength={contactLimits.message} required/>
        </label>
        {emailEnabled && <div className="contact-trap" aria-hidden="true">
          <input name="website" tabIndex={-1} autoComplete="off" aria-label="Website"/>
        </div>}
      </fieldset>
      <div className="contact-form-actions">
        <button type="submit" className="primary contact-submit" disabled={pending}>
          {emailEnabled ? pending ? labels.sending : labels.send : labels.continueTelegram}
          {pending ? <LoaderCircle className="contact-spinner" size={17} aria-hidden="true"/> :
            <Send className="directional" size={17} strokeWidth={1.7} aria-hidden="true"/>}
        </button>
        {!emailEnabled && <p className="contact-hint">{labels.telegramHint}</p>}
      </div>
      <div className="contact-feedback" role="status" aria-atomic="true">
        {status === 'sent' && <p data-result="success"><CheckCircle2 size={17} aria-hidden="true"/>{labels.sent}</p>}
        {status === 'invalid' && <p data-result="error">{labels.invalid}</p>}
        {status === 'failed' && <>
          <p data-result="error">{labels.failed}</p>
          <button type="button" onClick={() => window.open(draftLink, '_blank', 'noopener,noreferrer')}>
            {labels.continueTelegram}<ArrowUpRight size={15} className="directional" aria-hidden="true"/>
          </button>
        </>}
      </div>
    </form>
  );
}
