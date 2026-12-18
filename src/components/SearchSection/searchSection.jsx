import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { CiSearch } from "react-icons/ci";
import { FaMicrophone } from "react-icons/fa6";
import { IoClose } from "react-icons/io5";

const SpeechRecognition =
    typeof window !== "undefined" && (window.SpeechRecognition || window.webkitSpeechRecognition);

function SearchSection({ value = "", onChange = () => {} }) {
    const { t, i18n } = useTranslation();
    const [listening, setListening] = useState(false);
    const recognitionRef = useRef(null);

    useEffect(() => () => recognitionRef.current?.abort(), []);

    function startVoiceSearch() {
        if (!SpeechRecognition) return;
        if (listening) {
            recognitionRef.current?.stop();
            return;
        }
        const recognition = new SpeechRecognition();
        recognition.lang = i18n.language;
        recognition.interimResults = false;
        recognition.onresult = (e) => onChange(e.results[0][0].transcript);
        recognition.onend = () => setListening(false);
        recognition.onerror = () => setListening(false);
        recognitionRef.current = recognition;
        setListening(true);
        recognition.start();
    }

    return <section className="flex items-center justify-between bg-[#1c1c1c] w-[98%] mx-auto h-[56px] border-[#535862] focus-within:border-[#D2FF00] transition-colors border-[1px] rounded-[12px] py-[10px] px-[14px]">
        <CiSearch className="text-[#717680] text-[20px] mx-1 shrink-0" />
        <input
            type="search"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            aria-label={t("searchSection.placeholder")}
            placeholder={listening ? t("newsPage.search.listening") : t("searchSection.placeholder")}
            className="px-2 text-white w-[98%] bg-transparent outline-none [&::-webkit-search-cancel-button]:hidden"
        />
        {value && (
            <button type="button" onClick={() => onChange("")} aria-label={t("newsPage.search.clear")} className="text-[#717680] hover:text-white px-2">
                <IoClose className="text-[20px]" />
            </button>
        )}
        {SpeechRecognition && (
            <button
                type="button"
                onClick={startVoiceSearch}
                aria-label={t("newsPage.search.voice")}
                title={t("newsPage.search.voice")}
                className="border-[#717680] border-l-[1px] pl-2">
                <FaMicrophone className={`${listening ? "text-[#D2FF00] animate-pulse" : "text-[#717680] hover:text-white"} text-[20px]`} />
            </button>
        )}
    </section>
}
export default SearchSection
