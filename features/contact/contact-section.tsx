import {getTranslations} from 'next-intl/server';
import {ArrowUp, FileText, Mail, Phone} from 'lucide-react';
import {GitHubIcon, LinkedInIcon, TelegramIcon} from './brand-icons';
import {ContactForm} from './contact-form';
import {ContactSculpture} from './contact-sculpture';
import {contact} from './contact-links';

const channels = [
  {key: 'email', brand: 'email', Icon: Mail},
  {key: 'linkedin', brand: 'linkedin', Icon: LinkedInIcon},
  {key: 'phone', brand: 'phone', Icon: Phone},
  {key: 'telegram', brand: 'telegram', Icon: TelegramIcon},
  {key: 'github', brand: 'github', Icon: GitHubIcon},
  {key: 'resume', brand: 'resume', Icon: FileText},
] as const;

const brandClass: Record<(typeof channels)[number]['brand'], string> = {
  email: '[--contact-brand:#EA4335]',
  linkedin: '[--contact-brand:#0A66C2]',
  phone: '[--contact-brand:#16A34A]',
  telegram: '[--contact-brand:#229ED9]',
  github: '[--contact-brand:#24292F]',
  resume: '[--contact-brand:var(--accent)]',
};

export async function ContactSection() {
  const t = await getTranslations();
  const copy = await getTranslations('contactForm');
  const emailEnabled =
    process.env.PORTFOLIO_EMAIL_FORM === 'true' ||
    Boolean(process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim());
  const links = channels.flatMap(({key, brand, Icon}) => {
    const href = contact[key];
    if (!href) return [];
    const label = key === 'phone' || key === 'telegram' ? copy(key) : t(key);
    const external = href.startsWith('https://') || href.startsWith('http://');
    return [{key, brand, Icon, href, label, external}];
  });

  return (
    <footer
      id="contact"
      className="wrap section-rule relative isolate py-[clamp(4.2rem,7.5vw,6.5rem)_1.3rem] max-[750px]:pt-[3.6rem]"
      aria-labelledby="contact-title"
    >
      <div className="mb-[clamp(1.1rem,2.4vw,1.9rem)] grid justify-items-start gap-[.45rem]">
        <p className="kicker">
          <span />
          {t('contact')}
        </p>
        <h2
          id="contact-title"
          className="w-[min(100%,34ch)] text-[clamp(1.2rem,2.3vw,1.7rem)] font-medium leading-[1.45] tracking-normal text-balance text-muted"
        >
          {t('contactTitle')}
        </h2>
      </div>
      <div className="mb-[clamp(2.4rem,5vw,4.5rem)] grid grid-cols-1 items-stretch gap-[clamp(1rem,3.4vw,3.5rem)] max-[750px]:grid-cols-1 min-[751px]:grid-cols-[minmax(0,1.24fr)_minmax(0,1fr)]">
        <ContactForm
          emailEnabled={emailEnabled}
          telegram={contact.telegram}
          labels={{
            write: copy('write'),
            senderName: copy('senderName'),
            email: t('email'),
            message: copy('message'),
            send: copy('send'),
            sending: copy('sending'),
            sent: copy('sent'),
            invalid: copy('invalid'),
            failed: copy('failed'),
            continueTelegram: copy('continueTelegram'),
            telegramHint: copy('telegramHint'),
          }}
        />
        <div className="contact-rail relative grid min-w-0 content-center justify-items-center gap-[clamp(.85rem,2vw,1.35rem)] max-[750px]:order-[-1]">
          <svg className="absolute h-0 w-0" aria-hidden="true" focusable="false">
            <defs>
              <filter id="contact-satin" colorInterpolationFilters="sRGB">
                <feComponentTransfer>
                  <feFuncR type="table" tableValues=".15 .38 .55 .72 .85 .94 1" />
                  <feFuncG type="table" tableValues=".14 .42 .59 .73 .86 .95 1" />
                  <feFuncB type="table" tableValues=".14 .40 .60 .75 .87 .96 1" />
                </feComponentTransfer>
                <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  -.20 0 1.20 0 .015  0 0 0 1 0" />
              </filter>
            </defs>
          </svg>
          <ContactSculpture />
          <ul className="relative z-1 m-0 flex list-none flex-wrap items-center justify-center gap-3 p-0">
            {links.map(({key, brand, Icon, href, label, external}) => (
              <li key={key}>
                <a
                  href={href}
                  className={`contact-icon-link grid size-[2.7rem] place-items-center rounded-[.85rem] text-white shadow-[0_.3rem_.85rem_-0.4rem_color-mix(in_srgb,var(--contact-brand,var(--accent))_65%,transparent)] transition-[transform,filter,box-shadow] duration-200 ease-in-out hover:-translate-y-0.5 hover:scale-105 hover:brightness-108 hover:shadow-[0_.5rem_1rem_-0.35rem_color-mix(in_srgb,var(--contact-brand,var(--accent))_75%,transparent)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[var(--contact-brand,var(--accent))] bg-[var(--contact-brand,var(--accent))] ${brandClass[brand]}`}
                  data-brand={brand}
                  aria-label={label}
                  title={label}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noreferrer' : undefined}
                >
                  <Icon size={brand === 'linkedin' || brand === 'telegram' || brand === 'github' ? 20 : 21} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="flex justify-between gap-4 border-t border-line pt-[1.1rem] text-[.76rem] text-muted">
        <span>{t('name')}</span>
        <a href="#top" className="flex items-center gap-[.45rem] hover:text-accent">
          {t('top')} <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
