import newImage from "/images/newImage.jpg"
import avatar from "/images/avatar.jpg"
import play from "../../assets/play.mp4"
import { Link, useParams } from "react-router-dom"
import { FiArrowLeft } from "react-icons/fi"
import { motion } from "framer-motion"
import NewCard from "../../components/NewCard/newCard"
import NotFound from "../NotFound/notFound"
import { useTranslation } from "react-i18next"
import useCurrentLang from "../../hooks/useCurrentLang"
import useNewsArticles from "../../hooks/useNewsArticles"

const SECTIONS = ["section1", "section2", "section3"]
const paragraph = "font-['Chakra_Petch'] text-[18px] lg:text-[20px] leading-relaxed text-[#D5D7DA]"
const heading = "font-['Platypi'] italic text-[25px] lg:text-[36px] leading-tight font-bold text-white"

function NewsContact() {
    const { t } = useTranslation()
    const { id } = useParams()
    const currentLang = useCurrentLang()
    const articles = useNewsArticles()
    const article = articles.find((a) => String(a.id) === id)

    if (!article) return <NotFound />

    // Next three articles, wrapping around, so related posts never include the current one.
    const related = [1, 2, 3].map((offset) => articles[(article.id - 1 + offset) % articles.length])

    const bodyText = [
        t("newsContactPage.intro1"),
        t("newsContactPage.intro2"),
        ...SECTIONS.map((s) => t(`newsContactPage.sections.${s}.description`)),
    ].join(" ")
    const minutes = Math.max(1, Math.round(bodyText.split(/\s+/).length / 200))

    return <section className="bg-[#121212] py-16 lg:py-24">
        <motion.div
            key={article.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="w-[90%] mx-auto">
            <Link to={`/${currentLang}/News-and-reviews`} className="inline-flex items-center gap-2 text-[#D2FF00] font-['Chakra_Petch'] hover:underline mb-8">
                <FiArrowLeft className="rtl:rotate-180" /> {t("newsContactPage.backToNews")}
            </Link>
            <div className="flex flex-wrap items-center gap-3 font-['Chakra_Petch'] text-[16px] md:text-[20px]">
                <p className="text-[#D2FF00]">{article.date}</p>
                <span className="text-[#535862]">•</span>
                <p className="text-[#D5D7DA]">{t("newsContactPage.readTime", { count: minutes })}</p>
            </div>
            <h1 className="italic font-bold leading-tight py-6 font-['Platypi'] text-white text-[32px] md:text-[40px] lg:text-[56px]">{article.title}</h1>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-8">
                <div className="flex items-center gap-3">
                    <div className="flex justify-center items-center bg-[#D2FF00] w-[45px] h-[45px] rounded-full">
                        <img src={avatar} alt="" className="w-[95%] rounded-full" />
                    </div>
                    <p className="text-white font-['Chakra_Petch']">{t("newsContactPage.by")} <span className="font-bold">{article.author}</span></p>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    {article.tags.map((tag) => (
                        <span key={tag} className="py-1 px-3 rounded-[16px] border-[1px] border-[#D2FF00] text-[#D2FF00] font-['Geist'] text-[14px]">{tag}</span>
                    ))}
                </div>
            </div>
            <img src={newImage} alt={article.title} className="w-full lg:w-[90%] mx-auto rounded-[24px]" />
            <article className="w-full lg:w-[900px] mx-auto flex flex-col gap-8 py-12">
                <p className="font-['Chakra_Petch'] text-[20px] lg:text-[24px] leading-relaxed text-white border-l-4 rtl:border-l-0 rtl:border-r-4 border-[#D2FF00] pl-4 rtl:pl-0 rtl:pr-4">{article.description}</p>
                <p className={paragraph}>{t("newsContactPage.intro1")}</p>
                <p className={paragraph}>{t("newsContactPage.intro2")}</p>
                {SECTIONS.map((section, index) => (
                    <div key={section} className="flex flex-col gap-4">
                        <h2 className={heading}>{t(`newsContactPage.sections.${section}.title`)}</h2>
                        <p className={paragraph}>{t(`newsContactPage.sections.${section}.description`)}</p>
                        {index === 0 && (
                            <video
                                src={play}
                                autoPlay
                                muted
                                loop
                                playsInline
                                controls={false}
                                disablePictureInPicture
                                controlsList="nodownload nofullscreen noremoteplayback"
                                className="w-full object-cover h-[200px] md:h-[320px] rounded-[25px] mt-4"
                            ></video>
                        )}
                    </div>
                ))}
            </article>
            <h2 className="italic font-bold leading-[100%] py-8 font-['Platypi'] text-white text-[25px] md:text-[32px] lg:text-[48px]"><span className="text-[#D2FF00]"> {t("newsContactPage.relatedTopics.before")} </span> {t("newsContactPage.relatedTopics.after")}</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {related.map((a) => (
                    <NewCard key={a.id} id={a.id} cardNum={a.cardNum} />
                ))}
            </div>
        </motion.div>
    </section>
}
export default NewsContact
