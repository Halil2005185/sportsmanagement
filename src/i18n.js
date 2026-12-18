import i18n from "i18next";
import { initReactI18next } from "react-i18next";

import ar from "./locales/ar.json";
import en from "./locales/en.json";
import tr from "./locales/tr.json";
import fr from "./locales/fr.json";
import es from "./locales/es.json";
import de from "./locales/de.json";
import pt from "./locales/pt.json";
import it from "./locales/it.json";
import ja from "./locales/ja.json";
import ko from "./locales/ko.json";
import zh from "./locales/zh.json";
export const SUPPORTED_LANGS = ["en", "tr", "ar", "es", "fr", "pt", "de", "it", "ja", "ko", "zh"];

// Prefer the language in the URL so the first render already matches it.
const urlLang = window.location.pathname.split("/")[1];
const storedLang = localStorage.getItem("lang");
const savedLang = SUPPORTED_LANGS.includes(urlLang)
  ? urlLang
  : SUPPORTED_LANGS.includes(storedLang)
    ? storedLang
    : "en";
i18n.use(initReactI18next).init({
  resources: {
    ar: { translation: ar },
    en: { translation: en },
    tr: { translation: tr },
    fr: { translation: fr },
    es: { translation: es },
    de: { translation: de },
    pt: { translation: pt },
    it: { translation: it },
    ja: { translation: ja },
    ko: { translation: ko },
    zh: { translation: zh },
  },
  lng: savedLang,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
