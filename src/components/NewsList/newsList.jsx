import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import NewCard from "../NewCard/newCard";
import SearchSection from "../SearchSection/searchSection";
import useNewsArticles, { filterArticles } from "../../hooks/useNewsArticles";

// Searchable, tag-filterable grid of news articles. Runs fully in the browser.
function NewsList() {
    const { t } = useTranslation();
    const articles = useNewsArticles();
    const [query, setQuery] = useState("");
    const [activeTag, setActiveTag] = useState(null);

    const allTags = useMemo(() => [...new Set(articles.flatMap((a) => a.tags))], [articles]);
    const results = filterArticles(articles, query, activeTag);
    const filtering = Boolean(query.trim() || activeTag);

    function clearFilters() {
        setQuery("");
        setActiveTag(null);
    }

    return (
        <div className="flex flex-col gap-4">
            <SearchSection value={query} onChange={setQuery} />

            <div className="w-[98%] mx-auto flex gap-2 overflow-x-auto custom-scroll pb-2">
                {allTags.map((tag) => (
                    <button
                        key={tag}
                        type="button"
                        onClick={() => setActiveTag((prev) => (prev === tag ? null : tag))}
                        className={`${activeTag === tag ? "bg-[#D2FF00] text-[#121212]" : "text-[#D2FF00] hover:bg-[#D2FF001A]"} shrink-0 py-1 px-3 rounded-[16px] border-[1px] border-[#D2FF00] font-['Geist'] text-[14px] transition-colors`}>
                        {tag}
                    </button>
                ))}
            </div>

            {filtering && (
                <div className="w-[98%] mx-auto flex items-center justify-between text-[#D5D7DA] font-['Chakra_Petch']">
                    <p aria-live="polite">{t("newsPage.search.results", { count: results.length })}</p>
                    <button type="button" onClick={clearFilters} className="text-[#D2FF00] hover:underline">
                        {t("newsPage.search.clear")}
                    </button>
                </div>
            )}

            {results.length === 0 ? (
                <div className="w-[98%] mx-auto flex flex-col items-center gap-3 py-16 border-[1px] border-dashed border-[#535862] rounded-[24px] text-center">
                    <p className="text-white font-['Platypi'] italic font-bold text-[24px] md:text-[32px]">{t("newsPage.search.noResults")}</p>
                    <p className="text-[#D5D7DA] font-['Chakra_Petch']">{t("newsPage.search.noResultsHint")}</p>
                    <button type="button" onClick={clearFilters} className="mt-2 bg-[#D2FF00] rounded-[8px] py-3 px-6 font-bold font-['Chakra_Petch']">
                        {t("newsPage.search.clear")}
                    </button>
                </div>
            ) : (
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 w-[98%] mx-auto">
                    <AnimatePresence mode="popLayout">
                        {results.map((article) => (
                            <motion.div
                                layout
                                key={article.id}
                                initial={{ opacity: 0, y: 40 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.4, ease: "easeOut" }}
                            >
                                <NewCard
                                    id={article.id}
                                    cardNum={article.cardNum}
                                    activeTag={activeTag}
                                    onTagClick={(tag) => setActiveTag((prev) => (prev === tag ? null : tag))}
                                />
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
}

export default NewsList;
