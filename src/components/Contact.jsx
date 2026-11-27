import { useState } from 'react';
import { Copy, Github, Mail, Send } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { site } from '../data/site.js';
import { buildMailto, validateContact } from '../lib/validate.js';
import Section from './Section.jsx';

const EMPTY = { name: '', email: '', message: '' };

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">{label}</label>
      {children}
      {error && <p id={`${id}-error`} className="mt-1.5 text-sm text-rose">{error}</p>}
    </div>
  );
}

export default function Contact() {
  const { t } = useTranslation();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState(null);

  const update = (e) => setValues((v) => ({ ...v, [e.target.name]: e.target.value }));
  const text = (field) => (errors[field] ? t(`contact.errors.${errors[field]}`) : null);
  const aria = (field) => ({ 'aria-invalid': errors[field] ? 'true' : undefined, 'aria-describedby': errors[field] ? `${field}-error` : undefined });

  async function onSubmit(e) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) return setStatus(null);
    if (site.email) {
      window.location.href = buildMailto(site.email, t('contact.mailSubject', { name: values.name.trim() }), values);
      return setStatus('mailto');
    }
    try {
      await navigator.clipboard.writeText(`${values.message.trim()}\n\n${values.name.trim()} <${values.email.trim()}>`);
      return setStatus('noEmailCopied');
    } catch {
      return setStatus('noEmail');
    }
  }

  const rows = [
    { icon: Github, label: t('contact.github'), value: 'github.com/artur-dew', href: site.github },
    { icon: Mail, label: t('contact.email'), value: site.email, href: site.email && `mailto:${site.email}` },
    { icon: Send, label: t('contact.telegram'), value: site.telegram && `@${site.telegram}`, href: site.telegram && `https://t.me/${site.telegram}` },
  ];

  return (
    <Section id="contact" title={t('contact.title')} subtitle={t('contact.subtitle')}>
      <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
        <ul className="space-y-4 self-start">
          {rows.map(({ icon: Icon, label, value, href }) => (
            <li key={label} className="glass flex items-center gap-4 rounded-2xl p-5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-violet/20 text-violet"><Icon size={20} aria-hidden="true" /></span>
              <div className="min-w-0">
                <p className="text-sm text-mute">{label}</p>
                {href ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer" className="break-all font-medium hover:text-cyan">{value}</a> : <p className="font-medium text-mute">{t('contact.notAdded')}</p>}
              </div>
            </li>
          ))}
        </ul>

        <form onSubmit={onSubmit} noValidate className="glass space-y-5 rounded-3xl p-7">
          <Field id="name" label={t('contact.form.name')} error={text('name')}>
            <input id="name" name="name" autoComplete="name" value={values.name} onChange={update} className="field" {...aria('name')} />
          </Field>
          <Field id="email" label={t('contact.form.email')} error={text('email')}>
            <input id="email" name="email" type="email" autoComplete="email" value={values.email} onChange={update} className="field" {...aria('email')} />
          </Field>
          <Field id="message" label={t('contact.form.message')} error={text('message')}>
            <textarea id="message" name="message" rows={5} value={values.message} onChange={update} className="field resize-y" {...aria('message')} />
          </Field>
          <button type="submit" className="btn-primary">{site.email ? <Mail size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}{site.email ? t('contact.form.send') : t('contact.form.copy')}</button>
          <p role="status" className="min-h-[1.5rem] text-sm text-mute">{status && t(`contact.status.${status}`)}</p>
        </form>
      </div>
    </Section>
  );
}
