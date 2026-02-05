import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { en } from "../i18n/en";
import { ru } from "../i18n/ru";
import { uz } from "../i18n/uz";

export const resources = {
  en: { translation: en },
  ru: { translation: ru },
  uz: { translation: uz },
} as const;

export type LanguageCode = keyof typeof resources;

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources,
    lng: "en",
    fallbackLng: "en",
    compatibilityJSON: "v3",
    interpolation: {
      escapeValue: false,
    },
  });
}

export default i18n;
