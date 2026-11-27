import { Github } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { navItems, site } from '../data/site.js';
import LanguageSwitcher from './LanguageSwitcher.jsx';

export default function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-white/10 px-5 py-12">
      <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-extrabold">{site.name}</p>
          <p className="mt-1 text-mute">{t('footer.title')}</p>
          <a href={site.github} target="_blank" rel="noopener noreferrer" className="mt-4 inline-flex items-center gap-2 text-mute hover:text-cyan"><Github size={18} aria-hidden="true" />github.com/artur-dew</a>
        </div>
        <nav aria-label={t('nav.footer')}>
          <p className="mb-3 font-medium">{t('footer.navigate')}</p>
          <ul className="grid grid-cols-2 gap-2 text-mute">
            {navItems.map((id) => <li key={id}><a href={`#${id}`} className="hover:text-fog">{t(`nav.${id}`)}</a></li>)}
          </ul>
        </nav>
        <div>
          <p className="mb-3 font-medium">{t('footer.language')}</p>
          <LanguageSwitcher />
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm text-mute">&copy; {new Date().getFullYear()} {site.name}. {t('footer.rights')}</p>
    </footer>
  );
}
