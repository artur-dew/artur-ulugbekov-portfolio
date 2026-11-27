import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../i18n/index.js';

export default function LanguageSwitcher() {
  const { t, i18n } = useTranslation();
  return (
    <div role="group" aria-label={t('lang.label')} className="glass inline-flex rounded-full p-1 text-xs font-semibold">
      {LANGUAGES.map((lng) => {
        const active = i18n.language === lng;
        return (
          <button key={lng} type="button" lang={lng} aria-pressed={active} onClick={() => i18n.changeLanguage(lng)}
            className={`rounded-full px-3 py-1.5 transition ${active ? 'bg-violet text-ink' : 'text-mute hover:text-fog'}`}>
            {lng.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}
