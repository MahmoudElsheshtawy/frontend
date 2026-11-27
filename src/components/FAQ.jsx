import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, Sparkles, ArrowLeft } from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const WHATSAPP = "https://wa.me/201000000000"; // واتساب الأكاديمية (عدّله)
const FONT = "'Cairo', sans-serif";

const C = {
  purple: "#2D1469",
  gold: "#E3A008",
  goldLight: "#F5B82E",
  text: "#6B6880",
};

/* ---------- الأسئلة والإجابات ---------- */
const FAQS = [
  {
    q: "من أي سن بتقبلوا الأطفال؟",
    a: "بنبدأ من 5 سنوات في كورس سكراتش، وبنكمّل لحد 17 سنة في المسارات المتخصصة — كل كورس له الفئة العمرية المناسبة ليه.",
  },
  {
    q: "الحصص فردية ولا مجموعات؟",
    a: "الحصص مباشرة (لايف) مع مدرّب متخصص، وبنراعي إن كل طفل ياخد اهتمام كافي يشارك ويسأل ويبني مشاريعه بنفسه.",
  },
  {
    q: "فيه حصة تجريبية؟",
    a: "كلمنا على واتساب وهنوضحلك المتاح حاليًا قبل ما تسجّل، عشان تتأكد إن المسار مناسب لطفلك.",
  },
  {
    q: "إزاي بتابع تقدّم طفلي؟",
    a: "بتوصلك تقارير شهرية بنقاط قوة طفلك والتحديات اللي محتاجة شغل وخطة الشهر الجاي، وكمان بتقدر تشوف مشاريعه اللي عملها.",
  },
  {
    q: "الأسعار والتقسيط؟",
    a: "السعر بيختلف حسب الكورس أو المسار وبتلاقيه في كروت الكورسات. وتواصل معانا نوضحلك طرق الدفع وخطة السداد المناسبة من غير أي التزامات مفاجئة.",
  },
  {
    q: "طفلي محتاج أجهزة معيّنة؟",
    a: "يفضّل لابتوب أو كمبيوتر مكتبي مع إنترنت مستقر، وهنساعدك في تجهيز البرامج المطلوبة قبل أول حصة.",
  },
];

/* ---------- سؤال واحد ---------- */
const FaqItem = ({ data, index, open, onToggle }) => {
  const Icon = open ? Minus : Plus;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: EASE }}
      className="overflow-hidden rounded-2xl bg-white shadow-[0_8px_24px_-18px_rgba(45,20,105,0.25)] transition-shadow duration-300 hover:shadow-[0_12px_28px_-16px_rgba(45,20,105,0.3)]"
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center justify-between gap-4 px-6 py-6 text-start sm:py-7"
      >
        <span
          className="flex-1 text-[15px] font-extrabold leading-snug sm:text-base"
          style={{ color: C.purple }}
        >
          {data.q}
        </span>

        <Icon
          size={18}
          strokeWidth={3}
          className="shrink-0"
          style={{ color: C.gold }}
          aria-hidden="true"
        />
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p
              className="px-6 pb-6 text-[13px] font-medium leading-[2.1] sm:text-sm"
              style={{ color: C.text }}
            >
              {data.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ---------- قسم التواصل ---------- */
const ContactCard = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    transition={{ duration: 0.5, ease: EASE }}
    whileHover={{
      y: -3,
      boxShadow: "0 24px 48px -24px rgba(45,20,105,0.55)",
    }}
    className="relative mt-8 overflow-hidden rounded-[24px] px-6 py-8 shadow-[0_16px_40px_-26px_rgba(45,20,105,0.5)] sm:mt-10 sm:px-8"
    style={{
      background: "linear-gradient(135deg, #2F1569 0%, #48298C 100%)",
    }}
  >
    {/* دوائر زخرفية */}
    <span
      aria-hidden="true"
      className="absolute -right-8 -top-10 h-[120px] w-[120px] rounded-full"
      style={{ backgroundColor: "rgba(235,140,120,0.2)" }}
    />
    <span
      aria-hidden="true"
      className="absolute -bottom-10 -left-8 h-[100px] w-[100px] rounded-full"
      style={{ backgroundColor: "rgba(235,140,120,0.2)" }}
    />

    <div className="relative flex flex-col items-center gap-6 text-center md:flex-row md:items-center md:justify-between md:text-start">
      <div className="flex flex-col items-center gap-4 md:flex-row md:items-center">
        <div className="relative grid h-14 w-14 shrink-0 place-items-center rounded-2xl border border-white/15 bg-white/10 text-white">
          <MessageCircle size={26} strokeWidth={2} />
          <Sparkles
            size={14}
            strokeWidth={2.4}
            className="absolute -left-1 -top-1"
            style={{ color: C.goldLight }}
          />
        </div>

        <div>
          <h3 className="text-lg font-black text-white sm:text-xl">
            ما لقيتش إجابة سؤالك؟
          </h3>
          <p className="mt-1.5 max-w-md text-xs font-medium leading-[2] text-white/80 sm:text-sm">
            فريقنا جاهز يرد على أي استفسار، وبنساعدك تختار المسار المناسب لعمر
            ومستوى طفلك بكل سهولة.
          </p>
        </div>
      </div>

      <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
        <motion.a
          href={WHATSAPP}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.97 }}
          transition={{ duration: 0.2 }}
          className="group inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-black transition-[filter] duration-300 hover:brightness-105"
          style={{ backgroundColor: C.goldLight, color: C.purple }}
        >
          كلمنا على واتساب
          <ArrowLeft
            size={16}
            strokeWidth={2.6}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </motion.a>

        <Link
          to="/contact"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="inline-flex h-12 items-center justify-center rounded-full border border-white/25 bg-white/5 px-6 text-sm font-bold text-white transition-colors duration-300 hover:bg-white/15"
        >
          صفحة التواصل
        </Link>
      </div>
    </div>
  </motion.div>
);

/* ---------- القسم الرئيسي ---------- */
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      dir="rtl"
      style={{ fontFamily: FONT, backgroundColor: "#F3F0FA" }}
      className="w-full overflow-hidden py-14 sm:py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      <div className="mx-auto max-w-[780px] px-5 sm:px-7">
        {/* العنوان */}
        <div className="mb-10 text-center sm:mb-12">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.gold }}
            className="text-xs font-extrabold sm:text-sm"
          >
            عندك سؤال؟ إجابته هنا
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ color: C.purple }}
            className="mt-2 text-2xl font-black sm:text-3xl lg:text-4xl"
          >
            إجابات على أهم أسئلتكم
          </motion.h2>
        </div>

        {/* الأسئلة */}
        <div className="flex flex-col gap-3.5">
          {FAQS.map((f, i) => (
            <FaqItem
              key={f.q}
              data={f}
              index={i}
              open={openIndex === i}
              onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
            />
          ))}
        </div>

        {/* التواصل */}
        <ContactCard />
      </div>
    </section>
  );
};

export default FAQ;