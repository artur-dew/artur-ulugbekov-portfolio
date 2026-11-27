import { Database, Layout, Server, Wrench } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { skillGroups } from '../data/skills.js';
import Section from './Section.jsx';

const icons = { Layout, Server, Database, Wrench };

export default function Skills() {
  const { t } = useTranslation();
  return (
    <Section id="skills" title={t('skills.title')} subtitle={t('skills.subtitle')}>
      <div className="grid gap-5 sm:grid-cols-2">
        {skillGroups.map(({ id, icon, items }) => {
          const Icon = icons[icon];
          return (
            <article key={id} className="glass rounded-3xl p-7">
              <h3 className="flex items-center gap-3 font-display text-xl font-semibold">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet/20 text-violet"><Icon size={20} aria-hidden="true" /></span>
                {t(`skills.groups.${id}`)}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2">
                {items.map((s) => (
                  <li key={s.name} className="chip">{s.name}{s.level && <span className="ml-2 text-mute">{s.level}</span>}</li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
