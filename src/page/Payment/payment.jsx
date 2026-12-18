import { useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { FaCcMastercard, FaCcVisa } from "react-icons/fa";
import { FiLock } from "react-icons/fi";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import useCurrentLang from "../../hooks/useCurrentLang";
import {
    PLANS, DECLINED_TEST_CARD, digitsOnly, formatCardNumber, formatExpiry, detectBrand,
    isValidCardNumber, isValidExpiry, isValidCvv, createOrderNumber, saveOrder,
} from "../../utils/payment";

const label = "font-['Platypi'] italic text-[#D5D7DA] text-[20px] sm:text-[26px] font-bold";
const inputBase = "text-white font-['Chakra_Petch'] sm:text-[22px] w-full border-[1px] bg-[#2B2B2B] rounded-[12px] px-[16px] py-[10px] outline-none transition-colors";

function Field({ id, title, error, children }) {
    return <div className="flex w-full flex-col gap-2">
        <label htmlFor={id} className={label}>{title}</label>
        {children}
        {error && <p id={`${id}-error`} role="alert" className="text-[#FF6B6B] font-['Chakra_Petch'] text-[14px]">{error}</p>}
    </div>
}

function Payment() {
    const { t } = useTranslation();
    const currentLang = useCurrentLang();
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const plan = PLANS.includes(searchParams.get("plan")) ? searchParams.get("plan") : PLANS[0];
    const price = Number(t(`pricingPage.cards.${plan}.price`)) || 0;
    const formattedPrice = new Intl.NumberFormat(currentLang, { style: "currency", currency: "USD" }).format(price);

    const [form, setForm] = useState({ number: "", name: "", expiry: "", cvv: "" });
    const [errors, setErrors] = useState({});
    const [processing, setProcessing] = useState(false);
    const brand = detectBrand(form.number);

    function update(field, value) {
        setForm((prev) => ({ ...prev, [field]: value }));
        if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
    }

    function validate() {
        const next = {};
        if (!isValidCardNumber(form.number)) next.number = t("paymentPage.errors.cardNumber");
        if (form.name.trim().length < 2) next.name = t("paymentPage.errors.cardHolder");
        if (!isValidExpiry(form.expiry)) next.expiry = t("paymentPage.errors.expiry");
        if (!isValidCvv(form.cvv)) next.cvv = t("paymentPage.errors.cvv");
        setErrors(next);
        return Object.keys(next).length === 0;
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (processing || !validate()) return;
        setProcessing(true);

        const number = digitsOnly(form.number);
        const declined = number === DECLINED_TEST_CARD;
        // Simulate a payment provider round-trip.
        setTimeout(() => {
            if (declined) {
                navigate(`/${currentLang}/pricing/payment/failed-payment?plan=${plan}`);
                return;
            }
            saveOrder({
                orderNumber: createOrderNumber(),
                plan,
                price,
                currency: "USD",
                cardLast4: number.slice(-4),
                cardBrand: brand,
                holder: form.name.trim(),
                date: new Date().toISOString(),
            });
            navigate(`/${currentLang}/pricing/payment/successful-payment`);
        }, 1500);
    }

    const border = (field) => errors[field] ? "border-[#FF6B6B]" : "border-[#535862] focus:border-[#D2FF00]";

    return <section className="bg-[#121212] py-3" >
        <div className="w-[90%] mx-auto">
            <h2 className="italic font-bold leading-[100%] py-8 font-['Platypi'] text-white text-[32px] md:text-[48px] pl-4">{t("paymentPage.title.before")} <span className="text-[#D2FF00]">{t("paymentPage.title.highlight")}</span></h2>
            <div className="w-full mx-auto rounded-[40px] py-8 px-4 bg-[#1C1C1C]">
                <div className="mx-auto w-[95%] rounded-[40px] flex flex-col-reverse lg:flex-row gap-8 sm:gap-16 lg:gap-0 items-start justify-between">
                    <motion.form
                        noValidate
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full lg:w-[55%] flex flex-col gap-6">
                        <Field id="cardNumber" title={t("paymentPage.cardNumber")} error={errors.number}>
                            <div className="relative">
                                <input
                                    id="cardNumber"
                                    inputMode="numeric"
                                    autoComplete="cc-number"
                                    placeholder="0000 0000 0000 0000"
                                    value={form.number}
                                    onChange={(e) => update("number", formatCardNumber(e.target.value))}
                                    aria-invalid={Boolean(errors.number)}
                                    aria-describedby={errors.number ? "cardNumber-error" : undefined}
                                    dir="ltr"
                                    className={`${inputBase} ${border("number")} pr-[100px]`} />
                                <div dir="ltr" className="hidden absolute top-1/2 -translate-y-[50%] right-4 sm:flex items-center gap-2 sm:text-[30px]">
                                    <FaCcMastercard className={`text-[#F9A000] transition-opacity ${brand && brand !== "mastercard" ? "opacity-20" : ""}`} />
                                    <FaCcVisa className={`text-[#1A1F71] bg-white rounded-[3px] transition-opacity ${brand && brand !== "visa" ? "opacity-20" : ""}`} />
                                </div>
                            </div>
                        </Field>
                        <Field id="cardHolder" title={t("paymentPage.cardHolder")} error={errors.name}>
                            <input
                                id="cardHolder"
                                autoComplete="cc-name"
                                placeholder={t("paymentPage.cardHolderPlaceholder")}
                                value={form.name}
                                onChange={(e) => update("name", e.target.value)}
                                aria-invalid={Boolean(errors.name)}
                                className={`${inputBase} ${border("name")}`} />
                        </Field>
                        <div className="flex items-start gap-4 justify-between">
                            <Field id="cvv" title={t("paymentPage.cvv")} error={errors.cvv}>
                                <input
                                    id="cvv"
                                    inputMode="numeric"
                                    autoComplete="cc-csc"
                                    placeholder="CVV"
                                    value={form.cvv}
                                    onChange={(e) => update("cvv", digitsOnly(e.target.value).slice(0, 4))}
                                    aria-invalid={Boolean(errors.cvv)}
                                    dir="ltr"
                                    className={`${inputBase} ${border("cvv")}`} />
                            </Field>
                            <Field id="expiry" title={t("paymentPage.expiry")} error={errors.expiry}>
                                <input
                                    id="expiry"
                                    inputMode="numeric"
                                    autoComplete="cc-exp"
                                    placeholder="MM/YY"
                                    value={form.expiry}
                                    onChange={(e) => update("expiry", formatExpiry(e.target.value))}
                                    aria-invalid={Boolean(errors.expiry)}
                                    dir="ltr"
                                    className={`${inputBase} ${border("expiry")}`} />
                            </Field>
                        </div>
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full bg-[#D2FF00] rounded-[8px] px-[12px] py-[12px] sm:px-[24px] sm:py-[18px] flex justify-center items-center gap-3 hover:brightness-110 disabled:opacity-70 disabled:cursor-wait transition-all shadow-[0px_8px_16px_0px_#D2FF0029,0px_71px_29px_0px_#D2FF000A,0px_40px_24px_0px_#D2FF0021,0px_18px_18px_0px_#D2FF0036,0px_4px_10px_0px_#D2FF0040]">
                            {processing
                                ? <span className="w-5 h-5 border-2 border-[#121212] border-t-transparent rounded-full animate-spin" />
                                : <FiLock />}
                            <span className="font-['Geist'] font-bold sm:text-[24px] leading-[100%]">
                                {processing ? t("paymentPage.processing") : `${t("paymentPage.payNow")} · ${formattedPrice}`}
                            </span>
                        </button>
                        <div className="rounded-[12px] border-[1px] border-dashed border-[#535862] p-4 font-['Chakra_Petch'] text-[#D5D7DA] text-[14px] sm:text-[16px] flex flex-col gap-1">
                            <p className="text-[#D2FF00] font-bold">{t("paymentPage.demoNote")}</p>
                            <p>{t("paymentPage.testHint")}</p>
                        </div>
                    </motion.form>
                    <motion.aside
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.15 }}
                        className="w-full lg:w-[35%] rounded-[12px] p-2 sm:p-6 bg-[#1C1C1C] border-[1px] border-[#D2FF00] lg:sticky lg:top-6">
                        <h4 className="border-b-[1px] border-[#D5D7DA] text-[#D5D7DA] font-bold italic text-[20px] sm:text-[32px] font-['Platypi'] pl-2 pb-2 sm:p-[18px]">{t("paymentPage.orderDetails")}</h4>
                        <div className="flex flex-col gap-4 pt-4 px-2 pb-3 sm:p-[18px] font-['Chakra_Petch'] text-white">
                            <div className="flex items-center justify-between gap-4">
                                <p className="text-[#D5D7DA]">{t("paymentPage.plan")}</p>
                                <p className="font-bold text-end">{t(`pricingPage.cards.${plan}.title`)}</p>
                            </div>
                            <div className="flex items-center justify-between">
                                <p className="text-[#D5D7DA]">{t("paymentPage.duration")}</p>
                                <p>{t("paymentPage.oneMonth")}</p>
                            </div>
                            <ul className="flex flex-col gap-2 text-[14px] text-[#D5D7DA]">
                                {[].concat(t(`pricingPage.cards.${plan}.features`, { returnObjects: true })).slice(0, 3).map((f) => (
                                    <li key={f} className="flex items-center gap-2"><span className="w-[6px] h-[6px] rounded-full bg-[#D2FF00]" />{f}</li>
                                ))}
                            </ul>
                            <Link to={`/${currentLang}/pricing`} className="text-[#D2FF00] text-[14px] hover:underline w-fit">{t("paymentPage.changePlan")}</Link>
                        </div>
                        <div className="border-t-[1px] border-[#D5D7DA] flex items-center justify-between pt-4 pl-2 pb-2 sm:p-[18px]">
                            <p className="font-['Chakra_Petch'] leading-[100%] font-bold text-[#FFFFFF] text-[20px]">{t("paymentPage.total")}</p>
                            <p className="text-white font-['Chakra_Petch'] leading-[100%] font-bold text-[20px]">{formattedPrice}</p>
                        </div>
                    </motion.aside>
                </div>
            </div>
        </div>
    </section>
}
export default Payment
