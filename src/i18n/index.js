import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import en from './locales/en.js';
import ru from './locales/ru.js';
import uz from './locales/uz.js';

export const LANGUAGES = ['en', 'ru', 'uz'];
const STORAGE_KEY = 'lang';
const OG_LOCALES = { en: 'en_US', ru: 'ru_RU', uz: 'uz_UZ' };

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return LANGUAGES.includes(stored) ? stored : 'en';
  } catch {
    return 'en';
  }
}

function setMeta(selector, value) {
  document.head.querySelector(selector)?.setAttribute('content', value);
}

function applyLanguage(lng) {
  try {
    window.localStorage.setItem(STORAGE_KEY, lng);
  } catch {
    /* storage unavailable: the language still works for this session */
  }
  document.documentElement.lang = lng;
  const title = i18n.t('meta.title');
  const description = i18n.t('meta.description');
  document.title = title;
  setMeta('meta[name="description"]', description);
  setMeta('meta[property="og:title"]', title);
  setMeta('meta[property="og:description"]', description);
  setMeta('meta[property="og:locale"]', OG_LOCALES[lng]);
}

i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, ru: { translation: ru }, uz: { translation: uz } },
  lng: readStoredLanguage(),
  fallbackLng: 'en',
  supportedLngs: LANGUAGES,
  interpolation: { escapeValue: false },
  returnObjects: true,
});

i18n.on('languageChanged', applyLanguage);
applyLanguage(i18n.language);

export default i18n;
