import newImage from "/images/newImage.jpg";
import avatar from "/images/avatar.jpg";
import { FiArrowUpRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import useCurrentLang from "../../hooks/useCurrentLang";

function NewCard({ id, cardNum, onTagClick, activeTag }) {
    const { t } = useTranslation();
    const tags = t(`newsCard.cards.${cardNum}.tags`, {
        returnObjects: true,
    });
    const currentLang = useCurrentLang();
    const articleUrl = `/${currentLang}/News-and-reviews/${id}`;

    return (
        <section className="group w-[98%] flex flex-col gap-8 bg-[#1C1C1C] border-[#535862] hover:border-[#D2FF00] hover:-translate-y-1 hover:shadow-[0_12px_32px_0_#D2FF0014] transition-all duration-300 rounded-[24px] p-3 border-[1px] h-fit py-4">
            <Link to={articleUrl} className="overflow-hidden rounded-[12px] w-[98%] mx-auto">
                <img
                    src={newImage}
                    alt={t(`newsCard.cards.${cardNum}.title`)}
                    loading="lazy"
                    className="w-full rounded-[12px] group-hover:scale-105 transition-transform duration-500"
                />
            </Link>
            <div className="flex flex-col justify-between gap-4 h-full">
                <p className="font-[Chakra_Petch] text-[12px] leading-tight text-[#D5D7DA]">
                    {t(`newsCard.cards.${cardNum}.date`)}
                </p>
                <Link to={articleUrl}>
                    <h5 className="text-[26px] text-[#D2FF00] font-bold italic font-['Platypi'] leading-tight">
                        {t(`newsCard.cards.${cardNum}.title`)}
                    </h5>
                </Link>
                <p className="text-white text-[20px] font-['Chakra_Petch'] leading-tight">
                    {t(`newsCard.cards.${cardNum}.description`)}
                </p>
                <div className="flex items-center gap-4 flex-wrap">
                    {Array.isArray(tags) && tags.map((tag) => {
                        const active = activeTag === tag;
                        const className = `${active ? "bg-[#D2FF00]" : "bg-[#1C1C1C]"} py-2 px-3 flex items-center gap-4 rounded-[16px] border-[1px] border-[#D2FF00] transition-colors`;
                        const content = <>
                            <span className={`${active ? "bg-[#121212]" : "bg-[#D2FF00]"} w-[6px] h-[6px] inline-block rounded-full shadow-[0px_0px_6px_0px_#D2FF0080]`} />
                            <p className={`${active ? "text-[#121212]" : "text-[#D2FF00]"} leading-tight font-['Geist']`}>{tag}</p>
                        </>;
                        return onTagClick
                            ? <button key={tag} type="button" onClick={() => onTagClick(tag)} className={`${className} hover:bg-[#D2FF001A] cursor-pointer`}>{content}</button>
                            : <div key={tag} className={className}>{content}</div>;
                    })}
                </div>
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="flex justify-center items-center bg-[#D2FF00] w-[45px] h-[45px] rounded-full">
                            <img
                                src={avatar}
                                alt=""
                                loading="lazy"
                                className="w-[95%] mx-auto rounded-full"
                            />
                        </div>
                        <p className="text-white">{t(`newsCard.cards.${cardNum}.author`)}</p>
                    </div>
                    <Link to={articleUrl} className="flex items-center gap-2 text-[#D2FF00] font-bold font-['Chakra_Petch'] leading-tight hover:underline">
                        <span>{t(`newsCard.readMore`)}</span>
                        <FiArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
export default NewCard;
