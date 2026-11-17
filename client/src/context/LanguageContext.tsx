import React, { createContext, useContext, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import i18n, { DEFAULT_LANGUAGE, SupportedLanguage } from '../i18n/config';

export type Language = SupportedLanguage;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string, options?: any) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { t: i18nTranslate } = useTranslation();

  const [language, setLanguageState] = useState<Language>(() => {
    const saved = localStorage.getItem('smartgrid_lang');
    return saved === 'fr' || saved === 'en' ? saved : DEFAULT_LANGUAGE;
  });

  useEffect(() => {
    localStorage.setItem('smartgrid_lang', language);
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
    document.documentElement.lang = language;
    // Keep the document language in sync with the active interface language.
    document.documentElement.dir = 'ltr';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    i18n.changeLanguage(lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = 'ltr';
  };

  const t = (key: string, options?: any): string => {
    return i18nTranslate(key, options) as string;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) throw new Error('useLanguage must be used within LanguageProvider');
  return context;
};
