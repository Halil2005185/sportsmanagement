import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { SUPPORTED_LANGS } from "../i18n";

// Page section (second URL segment) -> navbar label used for the browser tab title.
const TITLE_KEYS = {
    "": "header.navbar.home",
    services: "header.navbar.services",
    partners: "header.navbar.partners",
    "News-and-reviews": "header.navbar.news",
    pricing: "header.navbar.pricing",
    "about-us": "header.navbar.about",
    "contact-us": "header.navbar.contact",
};

function RouteEffects() {
    const { pathname } = useLocation();
    const { t, i18n } = useTranslation();

    // Start every new page at the top instead of keeping the old scroll position.
    useEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }, [pathname]);

    useEffect(() => {
        const [, lang, section = ""] = pathname.split("/");
        const key = SUPPORTED_LANGS.includes(lang) ? TITLE_KEYS[section] : null;
        const site = t("common.siteName");
        document.title = key ? `${t(key)} | ${site}` : site;
    }, [pathname, t, i18n.language]);

    return null;
}

export default RouteEffects;
