import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus, MessageCircle, ArrowLeft } from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const WHATSAPP = "https://wa.me/201121360736"; // واتساب الأكاديمية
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
    a: "الحصص فرديه مباشرة (لايف) مع مدرّب متخصص، وبنراعي إن كل طفل ياخد اهتمام كافي يشارك ويسأل ويبني مشاريعه بنفسه.",
  },
  {
    q: "فيه حصة تجريبية؟",
    a: " نعم كلمنا  على واتساب وهنوضحلك المتاح حاليًا قبل ما تسجّل، عشان تتأكد إن المسار مناسب لطفلك.",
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
          className="flex-1 text-[15px] font-extrabold leading-[1.8] sm:text-base"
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

/* ---------- قسم التواصل (واتساب فقط) ---------- */
const ContactCard = () => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    transition={{ duration: 0.5, ease: EASE }}
    className="relative mt-8 overflow-hidden rounded-[26px] px-6 py-9 shadow-[0_20px_44px_-26px_rgba(45,20,105,0.6)] sm:mt-10 sm:px-10 sm:py-10"
    style={{
      background: "linear-gradient(135deg, #2F1569 0%, #48298C 100%)",
    }}
  >
    {/* زخرفة هادية بألوان الهوية */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full border border-white/10"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-[#F5B82E]/15 blur-2xl"
    />

    <div className="relative flex flex-col items-center gap-7 text-center md:flex-row md:justify-between md:gap-8 md:text-start">
      <div className="flex flex-col items-center gap-5 md:flex-row md:items-center md:gap-6">
        <span className="grid h-[68px] w-[68px] shrink-0 place-items-center rounded-[22px] bg-[#F5B82E] text-[#2D1469] shadow-[0_12px_26px_-12px_rgba(245,184,46,0.85)]">
          <MessageCircle size={32} strokeWidth={2.2} />
        </span>

        <div>
          <span className="block text-xs font-extrabold text-[#F5B82E] sm:text-sm">
            تواصل معنا
          </span>
          <h3 className="mt-1 text-[22px] font-black leading-[1.8] text-white sm:text-[28px]">
            ما لقيتش إجابة سؤالك؟
          </h3>
          <p className="mt-1 max-w-md text-[13px] font-medium leading-[2.1] text-white/80 sm:text-sm">
            فريقنا جاهز يرد على أي استفسار على واتساب، وبنساعدك تختار المسار
            المناسب لعمر ومستوى طفلك بكل سهولة.
          </p>
        </div>
      </div>

      <motion.a
        href={WHATSAPP}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.97 }}
        transition={{ duration: 0.2 }}
        className="group inline-flex h-[54px] w-full shrink-0 items-center justify-center gap-2.5 rounded-full px-9 text-base font-black shadow-[0_14px_28px_-14px_rgba(245,184,46,0.9)] transition-[filter] duration-300 hover:brightness-105 sm:w-auto"
        style={{ backgroundColor: C.goldLight, color: C.purple }}
      >
        كلمنا على واتساب
        <ArrowLeft
          size={18}
          strokeWidth={2.8}
          className="transition-transform duration-300 group-hover:-translate-x-1"
        />
      </motion.a>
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
      className="w-full overflow-hidden px-3 py-12 sm:px-0 sm:py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      <div className="mx-auto max-w-[780px] sm:px-7">
        {/* العنوان */}
        <div className="mb-8 text-center sm:mb-12">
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
            className="mt-2 text-[26px] font-black leading-[1.8] sm:text-3xl lg:text-4xl"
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