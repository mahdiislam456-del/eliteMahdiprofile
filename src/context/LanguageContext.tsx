import React, { createContext, useContext } from 'react';
import { LanguageCode, PortfolioTranslations, TRANSLATIONS } from '../data/i18n';

interface LanguageContextValue {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  toggleLanguage: () => void;
  t: PortfolioTranslations;
}

const LanguageContext = createContext<LanguageContextValue>({
  language: 'en',
  setLanguage: () => {},
  toggleLanguage: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({
  language,
  setLanguage,
  children,
}: {
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
  children: React.ReactNode;
}) {
  const toggleLanguage = () => {
    setLanguage(language === 'en' ? 'bn' : 'en');
  };

  return (
    <LanguageContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t: TRANSLATIONS[language],
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
