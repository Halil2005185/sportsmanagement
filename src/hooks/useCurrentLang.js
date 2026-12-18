import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGS } from "../i18n";

// Returns the active language code and re-renders the caller whenever it changes.
export default function useCurrentLang() {
    const { i18n } = useTranslation();
    const lang = i18n.resolvedLanguage || i18n.language;
    return SUPPORTED_LANGS.includes(lang) ? lang : "en";
}
