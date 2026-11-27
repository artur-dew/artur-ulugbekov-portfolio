import { useTranslation } from 'react-i18next';
import Section from './Section.jsx';

export default function About() {
  const { t } = useTranslation();
  return (
    <Section id="about" title={t('about.title')} subtitle={t('about.subtitle')}>
      <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
        <div className="max-w-prose space-y-5 text-lg leading-relaxed text-fog/90">
          <p>{t('about.p1')}</p>
          <p>{t('about.p2')}</p>
          <p>{t('about.p3')}</p>
        </div>
        <dl className="glass space-y-6 self-start rounded-3xl p-7">
          <div><dt className="text-sm text-mute">{t('about.languages')}</dt><dd className="mt-1 text-lg font-medium">{t('about.languagesValue')}</dd></div>
          <div><dt className="text-sm text-mute">{t('about.focus')}</dt><dd className="mt-1 text-lg font-medium">{t('about.focusValue')}</dd></div>
        </dl>
      </div>
    </Section>
  );
}
