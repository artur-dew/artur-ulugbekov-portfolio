import { Github, Mail, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { site } from '../data/site.js';
import Section from './Section.jsx';

export default function Contact() {
  const { t } = useTranslation();

  const rows = [
    { icon: Github, label: t('contact.github'), value: 'github.com/artur-dew', href: site.github },
    { icon: Mail, label: t('contact.email'), value: site.email, href: site.email && `mailto:${site.email}` },
    { icon: Send, label: t('contact.telegram'), value: site.telegram && `@${site.telegram}`, href: site.telegram && `https://t.me/${site.telegram}` },
  ];

  return (
    <Section id="contact" title={t('contact.title')} subtitle={t('contact.subtitle')}>
      <div className="max-w-xl">
        <ul className="space-y-4">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet/20 text-violet">
                <Icon size={20} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="text-sm text-mute">{label}</p>
                {href ? (
                  <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="break-all font-medium hover:text-cyan">
                    {value}
                  </a>
                ) : (
                  <p className="font-medium text-mute">{t('contact.notAdded')}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
