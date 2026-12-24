import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';

const LanguageContext = createContext({
  lang: 'en',
  setLang: () => {},
  t: TRANSLATIONS.en,
});

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  // Keep <html lang="ta"> synced for proper Tamil font shaping & screen readers
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: TRANSLATIONS[lang] || TRANSLATIONS.en,
    }),
    [lang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
