import { Link } from "react-router-dom";
import CustomerReviews from "../../components/CustomerReviews/customerReviews";
import Studyom from "../../components/Studyom/studyom";
import NewsList from "../../components/NewsList/newsList";
import { useTranslation } from "react-i18next";
import useCurrentLang from "../../hooks/useCurrentLang";

function OurNews() {
    const { t } = useTranslation();
    const currentLang = useCurrentLang();
    return (
        <section className="bg-[#121212]  py-4 ">
            <div className="w-[90%] mx-auto flex flex-col gap-4 ">
                <div className="w-full md:w-[98%] mx-auto flex items-center justify-between">
                    <h2 className="text-[26px]  lg:text-[48px] text-white font-bold italic leading-[100%] font-['Platypi']">
                        {t("newsPage.hero.title.before")}{" "}
                        <span className="text-[#D2FF00]">
                            {t("newsPage.hero.title.highlight")}
                        </span>
                    </h2>
                    <Link
                        to={`/${currentLang}/News-and-reviews/viewAll`}
                        className="lg:text-[28px] text-[#D2FF00]  font-['Chakra_Petch'] leading-[100%] pt-1"
                    >
                        {t("newsPage.hero.viewAll")}
                    </Link>
                </div>
                <NewsList />

                <div className="flex flex-col gap-8 py-10">
                    <h2 className="text-[26px] lg:text-[48px] text-white font-bold leading-[100%] italic font-['Platypi'] ">
                        {t("newsPage.reviews.title.before")}{" "}
                        <span className="text-[#D2FF00] ">
                            {t("newsPage.reviews.title.highlight")}
                        </span>{" "}
                        {t("newsPage.reviews.title.after")}
                    </h2>
                    <div className="custom-scroll flex items-center gap-4 overflow-x-auto ">
                        <div className="flex flex-col gap-4">
                            <CustomerReviews cardNum="card1" />
                            <CustomerReviews cardNum="card2" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <CustomerReviews cardNum="card1" />
                            <CustomerReviews cardNum="card2" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <CustomerReviews cardNum="card1" />
                            <CustomerReviews cardNum="card2" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <CustomerReviews cardNum="card1" />
                            <CustomerReviews cardNum="card2" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <CustomerReviews cardNum="card1" />
                            <CustomerReviews cardNum="card2" />
                        </div>
                        <div className="flex flex-col gap-4">
                            <CustomerReviews cardNum="card1" />
                            <CustomerReviews cardNum="card2" />
                        </div>
                    </div>
                </div>
            </div>
            <div className="lg:w-[90%] mx-auto">
                <Studyom />
            </div>
        </section>
    );
}
export default OurNews;
