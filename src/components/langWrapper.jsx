import { useEffect } from "react";
import { Outlet, useParams } from "react-router-dom";
import i18n, { SUPPORTED_LANGS } from "../i18n";
import NotFound from "../page/NotFound/notFound";

function LangWrapper() {
    const { lang } = useParams();
    const isSupported = SUPPORTED_LANGS.includes(lang);

    useEffect(() => {
        if (!isSupported) return;
        if (i18n.language !== lang) i18n.changeLanguage(lang);
        localStorage.setItem("lang", lang);
        document.documentElement.lang = lang;
        document.documentElement.dir = i18n.dir(lang);
    }, [lang, isSupported]);

    if (!isSupported) return <NotFound />;

    return <Outlet />;
}

export default LangWrapper;
