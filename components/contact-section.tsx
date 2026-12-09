import {getTranslations} from 'next-intl/server';
import {ArrowUp, FileText, Mail, Phone} from 'lucide-react';
import {GitHubIcon, LinkedInIcon, TelegramIcon} from '@/components/brand-icons';
import {ContactForm} from '@/components/contact-form';
import {ContactSculpture} from '@/components/contact-sculpture';
import {contact} from '@/lib/site';

const channels = [
  {key: 'email', brand: 'email', Icon: Mail},
  {key: 'linkedin', brand: 'linkedin', Icon: LinkedInIcon},
  {key: 'phone', brand: 'phone', Icon: Phone},
  {key: 'telegram', brand: 'telegram', Icon: TelegramIcon},
  {key: 'github', brand: 'github', Icon: GitHubIcon},
  {key: 'resume', brand: 'resume', Icon: FileText},
] as const;

export async function ContactSection() {
  const t = await getTranslations();
  const copy = await getTranslations('contactForm');
  const emailEnabled = process.env.PORTFOLIO_EMAIL_FORM === 'true' || Boolean(
    process.env.RESEND_API_KEY?.trim() && process.env.CONTACT_FROM_EMAIL?.trim(),
  );
  const links = channels.flatMap(({key, brand, Icon}) => {
    const href = contact[key];
    if (!href) return [];
    const label = key === 'phone' || key === 'telegram' ? copy(key) : t(key);
    const external = href.startsWith('https://') || href.startsWith('http://');
    return [{key, brand, Icon, href, label, external}];
  });

  return (
    <footer id="contact" className="wrap closing section-rule" aria-labelledby="contact-title">
      <div className="contact-heading">
        <p className="kicker">
          <span />
          {t('contact')}
        </p>
        <h2 id="contact-title">{t('contactTitle')}</h2>
      </div>
      <div className="closing-body">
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
        <div className="contact-rail">
          <svg className="contact-art-finish" aria-hidden="true" focusable="false">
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
          <ul className="contact-links">
            {links.map(({key, brand, Icon, href, label, external}) => (
              <li key={key}>
                <a
                  href={href}
                  className="contact-icon-link"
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
      <div className="footer-bottom">
        <span>{t('name')}</span>
        <a href="#top">
          {t('top')} <ArrowUp size={14} aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
