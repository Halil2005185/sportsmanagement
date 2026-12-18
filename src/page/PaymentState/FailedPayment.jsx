import { LuCircleX } from "react-icons/lu";
import { Link, useSearchParams } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useCurrentLang from "../../hooks/useCurrentLang";
import { PLANS } from "../../utils/payment";

function FailedPayment() {
    const { t } = useTranslation();
    const currentLang = useCurrentLang();
    const [searchParams] = useSearchParams();
    const plan = PLANS.includes(searchParams.get("plan")) ? searchParams.get("plan") : PLANS[0];

    return <section className="bg-[#121212]">
        <div className="md:w-[90%] mx-auto flex flex-col gap-8 py-14">
            <motion.div
                initial={{ opacity: 0, x: 0 }}
                animate={{ opacity: 1, x: [0, -12, 12, -8, 8, 0] }}
                transition={{ duration: 0.6 }}
                className="flex flex-col items-center justify-center">
                <LuCircleX className="drop-shadow-[10px_30px_84px_#D2FF00] font-bold text-[#D2FF00] text-[150px]" />
                <h2 className="italic font-bold leading-tight pt-8 pb-4 font-['Platypi'] text-center text-white text-[26px] md:text-[48px] px-4">{t("paymentResult.failed.before")} <span className="text-[#D2FF00]">{t("paymentResult.failed.highlight")}</span> {t("paymentResult.failed.after")}</h2>
                <p className="text-[#D5D7DA] font-['Chakra_Petch'] text-center text-[18px] px-4">{t("paymentResult.failed.reason")}</p>
            </motion.div>
            <div className="w-[90%] sm:w-[60%] lg:w-[40%] mx-auto flex flex-col sm:flex-row gap-4">
                <Link to={`/${currentLang}/pricing/payment?plan=${plan}`} className="w-full bg-[#D2FF00] hover:brightness-110 rounded-[8px] px-[12px] py-[12px] sm:px-[24px] sm:py-[18px] flex justify-center items-center shadow-[0px_8px_16px_0px_#D2FF0029,0px_40px_24px_0px_#D2FF0021,0px_4px_10px_0px_#D2FF0040]">
                    <span className="font-['Geist'] font-bold sm:text-[22px] leading-[100%]">{t("paymentResult.tryAgain")}</span>
                </Link>
                <Link to={`/${currentLang}/contact-us`} className="w-full border-[1px] border-[#D2FF00] text-[#D2FF00] hover:bg-[#D2FF001A] rounded-[8px] px-[12px] py-[12px] sm:px-[24px] sm:py-[18px] flex justify-center items-center">
                    <span className="font-['Geist'] font-bold sm:text-[22px] leading-[100%]">{t("common.contactUs")}</span>
                </Link>
            </div>
        </div>
    </section>
}
export default FailedPayment
