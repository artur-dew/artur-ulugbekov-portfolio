import { Bug, Database, Layers, Layout, Server, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { serviceIcons } from '../data/services.js';
import Section from './Section.jsx';

const icons = { Server, Layout, Database, ShieldCheck, Bug, Layers };

export default function Services() {
  const { t } = useTranslation();
  const items = t('services.items', { returnObjects: true });
  return (
    <Section id="services" title={t('services.title')} subtitle={t('services.subtitle')}>
      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => {
          const Icon = icons[serviceIcons[i]];
          return (
            <li key={item.title} className="glass rounded-3xl p-7">
              <span className="grid h-11 w-11 place-items-center rounded-xl bg-cyan/15 text-cyan"><Icon size={22} aria-hidden="true" /></span>
              <h3 className="mt-5 font-display text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-mute">{item.desc}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
