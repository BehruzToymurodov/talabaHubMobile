import React, { useEffect, useState } from "react";
import { I18nextProvider } from "react-i18next";
import i18n, { LanguageCode, resources } from "./i18n";
import { getItem, setItem, storageKeys } from "./storage";

const supportedLanguages = Object.keys(resources) as LanguageCode[];

export const I18nProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await getItem<LanguageCode>(storageKeys.lang);
      if (mounted && saved && supportedLanguages.includes(saved)) {
        await i18n.changeLanguage(saved);
      }
      if (mounted) setReady(true);
    })();
    return () => {
      mounted = false;
    };
  }, []);

  if (!ready) return null;

  return <I18nextProvider i18n={i18n}>{children}</I18nextProvider>;
};

export function useLanguage() {
  const language = (i18n.language?.split("-")[0] || "en") as LanguageCode;

  const setLanguage = async (lng: LanguageCode) => {
    await i18n.changeLanguage(lng);
    await setItem(storageKeys.lang, lng);
  };

  return {
    language,
    setLanguage,
    supportedLanguages,
  };
}
