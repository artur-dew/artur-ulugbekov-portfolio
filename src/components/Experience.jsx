import { useTranslation } from 'react-i18next';
import { experience } from '../data/experience.js';
import Section from './Section.jsx';

export default function Experience() {
  const { t } = useTranslation();
  return (
    <Section id="experience" title={t('experience.title')} subtitle={t('experience.subtitle')}>
      <ol className="relative space-y-8 border-l border-white/15 pl-8">
        {experience.map(({ id, period }) => {
          const key = `experience.items.${id}`;
          return (
            <li key={id} className="relative">
              <span aria-hidden="true" className="absolute -left-[2.45rem] top-2 h-3 w-3 rounded-full bg-cyan shadow-[0_0_0_4px_rgba(34,211,238,0.2)]" />
              <article className="glass rounded-3xl p-7">
                <h3 className="font-display text-2xl font-semibold">{t(`${key}.title`)}</h3>
                <p className="mt-1 text-mute">{t(`${key}.meta`)}{period ? `, ${period}` : ''}</p>
                <p className="mt-4 max-w-prose text-fog/90">{t(`${key}.desc`)}</p>
                <ul className="mt-4 list-disc space-y-2 pl-5 text-fog/90 marker:text-violet">
                  {t(`${key}.points`, { returnObjects: true }).map((p) => <li key={p}>{p}</li>)}
                </ul>
              </article>
            </li>
          );
        })}
      </ol>
      <p className="mt-8 max-w-prose text-mute">{t('experience.more')}</p>
    </Section>
  );
}
