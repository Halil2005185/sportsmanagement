import { LuCircleCheckBig } from "react-icons/lu";
import { FiDownload } from "react-icons/fi";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useCurrentLang from "../../hooks/useCurrentLang";
import { loadOrder } from "../../utils/payment";

function SuccessfulPayment() {
    const { t } = useTranslation();
    const currentLang = useCurrentLang();
    const order = loadOrder();

    if (!order) {
        return <section className="bg-[#121212] py-24">
            <div className="w-[90%] mx-auto flex flex-col items-center gap-6 text-center">
                <p className="text-white font-['Platypi'] italic font-bold text-[26px] md:text-[40px]">{t("paymentResult.noOrder")}</p>
                <Link to={`/${currentLang}/pricing`} className="bg-[#D2FF00] rounded-[8px] py-4 px-8 font-['Geist'] font-bold hover:brightness-110">
                    {t("paymentResult.seePlans")}
                </Link>
            </div>
        </section>
    }

    const planTitle = t(`pricingPage.cards.${order.plan}.title`);
    const total = new Intl.NumberFormat(currentLang, { style: "currency", currency: order.currency }).format(order.price);
    const date = new Intl.DateTimeFormat(currentLang, { dateStyle: "long", timeStyle: "short" }).format(new Date(order.date));
    const card = `${order.cardBrand ? order.cardBrand.toUpperCase() + " " : ""}•••• ${order.cardLast4}`;

    const rows = [
        [t("paymentResult.orderNumber"), order.orderNumber],
        [t("paymentResult.date"), date],
        [t("paymentPage.plan"), planTitle],
        [t("paymentPage.duration"), t("paymentPage.oneMonth")],
        [t("paymentResult.card"), card],
    ];

    function downloadInvoice() {
        const lines = [
            `${t("common.siteName")} - ${t("paymentResult.invoice")}`,
            "=".repeat(40),
            ...rows.map(([k, v]) => `${k}: ${v}`),
            `${t("paymentPage.cardHolder")}: ${order.holder}`,
            "-".repeat(40),
            `${t("paymentPage.total")}: ${total}`,
            "",
            t("paymentPage.demoNote"),
        ];
        const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `invoice-${order.orderNumber}.txt`;
        a.click();
        URL.revokeObjectURL(url);
    }

    return <section className="bg-[#121212]">
        <div className="w-[98%] md:w-[90%] mx-auto flex flex-col py-14">
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ type: "spring", stiffness: 200, damping: 15 }}
                className="flex flex-col items-center justify-center">
                <LuCircleCheckBig className="drop-shadow-[10px_30px_84px_#D2FF00] font-bold text-[#D2FF00] text-[150px]" />
                <h2 className="italic font-bold leading-tight py-8 font-['Platypi'] text-white text-center text-[26px] md:text-[48px] px-4">{t("paymentResult.success.before")} <span className="text-[#D2FF00]">{t("paymentResult.success.highlight")}</span> {t("paymentResult.success.after")}</h2>
            </motion.div>
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="w-full lg:w-[45%] mx-auto rounded-[12px] p-2 sm:p-6 bg-[#1C1C1C] border-[1px] border-[#D2FF00]">
                <h4 className="border-b-[1px] border-[#D5D7DA] text-[#D5D7DA] font-bold italic text-[20px] sm:text-[32px] font-['Platypi'] pl-2 pb-2 sm:p-[18px]">{t("paymentPage.orderDetails")}</h4>
                <dl className="flex flex-col gap-4 pt-4 px-2 pb-3 sm:p-[18px] font-['Chakra_Petch']">
                    {rows.map(([k, v]) => (
                        <div key={k} className="flex items-center justify-between gap-4">
                            <dt className="text-[#D5D7DA]">{k}</dt>
                            <dd className="text-white text-end font-bold">{v}</dd>
                        </div>
                    ))}
                </dl>
                <div className="border-t-[1px] border-[#D5D7DA] flex items-center justify-between pt-4 pl-2 pb-4 sm:p-[18px]">
                    <p className="font-['Chakra_Petch'] font-bold text-white text-[20px]">{t("paymentPage.total")}</p>
                    <p className="font-['Chakra_Petch'] font-bold text-[#D2FF00] text-[20px]">{total}</p>
                </div>
                <div className="flex gap-4">
                    <button type="button" onClick={downloadInvoice} className="w-full cursor-pointer bg-transparent border-[1px] border-[#D2FF00] hover:bg-[#D2FF001A] transition-colors rounded-[8px] px-[12px] py-[12px] sm:px-[24px] sm:py-[18px] flex justify-center items-center gap-2 text-[#D2FF00]">
                        <FiDownload />
                        <span className="font-['Geist'] font-bold sm:text-[18px] leading-[100%] text-center">{t("paymentResult.downloadInvoice")}</span>
                    </button>
                    <Link to={`/${currentLang}/contact-us`} className="w-full cursor-pointer bg-[#D2FF00] hover:brightness-110 rounded-[8px] px-[12px] py-[12px] sm:px-[24px] sm:py-[18px] flex justify-center items-center">
                        <span className="font-['Geist'] font-bold sm:text-[18px] leading-[100%] text-center">{t("common.contactUs")}</span>
                    </Link>
                </div>
            </motion.div>
            <Link to={`/${currentLang}`} className="mx-auto mt-8 text-[#D2FF00] font-['Chakra_Petch'] hover:underline">{t("common.backHome")}</Link>
        </div>
    </section>
}
export default SuccessfulPayment
