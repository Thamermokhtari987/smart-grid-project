import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import fr from '../locales/fr.json';
import en from '../locales/en.json';

export type SupportedLanguage = 'fr' | 'en';
export const DEFAULT_LANGUAGE: SupportedLanguage = 'fr';

const getInitialLanguage = (): SupportedLanguage => {
  const saved = localStorage.getItem('smartgrid_lang');
  if (saved === 'fr' || saved === 'en') {
    return saved;
  }
  return DEFAULT_LANGUAGE;
};

const initialLang = getInitialLanguage();

i18n
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
    },
    lng: initialLang,
    fallbackLng: DEFAULT_LANGUAGE,
    supportedLngs: ['fr', 'en'],
    interpolation: {
      escapeValue: false, // React already escapes values
    },
  });

// The interface is strictly left-to-right. Always force LTR on the document,
// even if a stale language preference was stored by an older version.
if (typeof document !== 'undefined') {
  document.documentElement.lang = initialLang;
  document.documentElement.dir = 'ltr';
}

export default i18n;
