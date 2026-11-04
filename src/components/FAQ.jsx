import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, MessageCircle, Sparkles, ArrowLeft } from "lucide-react";

const WHATSAPP = "https://wa.me/201000000000"; // واتساب الأكاديمية (عدّله)

/* ---------- الأسئلة والإجابات ---------- */
const faqs = [
  {
    q: "هل أحتاج إلى جهاز كمبيوتر محمول؟",
    a: "يفضّل استخدام لابتوب أو كمبيوتر مكتبي مع إنترنت مستقر، لأن المسارات تعتمد على برامج مثل Scratch وmBlock وPython. وهنساعدك في تجهيز البرامج المطلوبة قبل أول جلسة.",
  },
  {
    q: "هل تتطلب الخبرة المسبقة؟",
    a: "لا، مش مطلوب أي خبرة. بنبدأ من الصفر ونمشي مع الطفل خطوة بخطوة، وكل مسار مناسب لعمر ومستوى معيّن.",
  },
  {
    q: "هل الجلسات مباشرة؟",
    a: "نعم، الجلسات مباشرة مع مدرّب متخصص، والطفل بيشارك ويسأل ويبني مشاريعه بنفسه خلال الجلسة.",
  },
  {
    q: "هل هناك شهادة؟",
    a: "نعم، بيحصل الطفل على شهادة إتمام بعد انتهاء المسار، مع مشاريعه اللي عملها خلال الكورس.",
  },
  {
    q: "كيف تعمل المدفوعات؟",
    a: "تواصل معانا وهنوضحلك طرق الدفع المتاحة وخطة السداد المناسبة قبل ما تسجّل، من غير أي التزامات مفاجئة.",
  },
  {
    q: "ماذا يحدث إذا غاب طفلي عن حصة؟",
    a: "ولا يهمك، كلمنا قبل الحصة ونرتب لك تعويضها بما يناسب الجدول، عشان الطفل ما يفوّتش أي جزء من المسار.",
  },
];

/* ---------- درجات ألوان هادئة وناعمة ---------- */
const tones = [
  {
    badge: "bg-violet-50 text-violet-700",
    badgeOn: "bg-[#6D5BD0] text-white",
    icon: "bg-violet-50 text-violet-600",
    iconOn: "bg-[#6D5BD0] text-white",
    bar: "bg-[#6D5BD0]",
    ring: "border-violet-200",
  },
  {
    badge: "bg-purple-50 text-purple-700",
    badgeOn: "bg-purple-600 text-white",
    icon: "bg-purple-50 text-purple-600",
    iconOn: "bg-purple-600 text-white",
    bar: "bg-purple-600",
    ring: "border-purple-200",
  },
  {
    badge: "bg-indigo-50 text-indigo-700",
    badgeOn: "bg-indigo-600 text-white",
    icon: "bg-indigo-50 text-indigo-600",
    iconOn: "bg-indigo-600 text-white",
    bar: "bg-indigo-600",
    ring: "border-indigo-200",
  },
];

/* ---------- أنيميشن هادئ وخفيف جداً ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

/* ---------- سؤال واحد ---------- */
const FaqItem = ({ data, index, open, onToggle }) => {
  const tone = tones[index % tones.length];
  const num = String(index + 1).padStart(2, "0");

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className={`relative overflow-hidden rounded-2xl border bg-white transition-all duration-300 ${
        open
          ? `${tone.ring} shadow-md shadow-violet-950/5`
          : "border-slate-200/80 shadow-xs hover:border-violet-200"
      }`}
    >
      {/* شريط جانبي يظهر عند الفتح */}
      <motion.span
        aria-hidden
        initial={false}
        animate={{ scaleY: open ? 1 : 0 }}
        transition={{ duration: 0.3 }}
        style={{ transformOrigin: "top" }}
        className={`absolute inset-y-0 start-0 w-1.5 ${tone.bar}`}
      />

      <button
        type="button"
        onClick={onToggle}
        aria-expanded={open}
        className="flex w-full items-center gap-4 p-4 text-start sm:p-5"
      >
        {/* الرقم */}
        <span
          className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl text-sm font-bold transition-colors duration-300 ${
            open ? tone.badgeOn : tone.badge
          }`}
        >
          {num}
        </span>

        {/* السؤال */}
        <span
          className={`flex-1 text-base font-bold leading-snug transition-colors duration-300 sm:text-lg ${
            open ? "text-violet-950" : "text-slate-800"
          }`}
        >
          {data.q}
        </span>

        {/* الأيقونة */}
        <motion.span
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.2 }}
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-full transition-colors duration-300 ${
            open ? tone.iconOn : tone.icon
          }`}
        >
          <Plus size={16} strokeWidth={2.4} />
        </motion.span>
      </button>

      {/* الإجابة */}
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-sm font-normal leading-relaxed text-slate-600 sm:ps-[4.5rem] sm:text-base">
              {data.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/* ---------- القسم الرئيسي ---------- */
const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section
      id="faq"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-slate-50/70 via-white to-violet-50/40 px-4 py-16 md:py-24"
    >
      <div className="relative z-10 mx-auto max-w-7xl">
        {/* العنوان */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-1.5 text-sm font-bold text-violet-700 shadow-xs">
            <span className="h-2 w-2 rounded-full bg-[#6D5BD0]" />
            عندك سؤال؟ إجابته هنا
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-relaxed text-slate-900 md:text-5xl">
            الأسئلة{" "}
            <span className="relative inline-block text-[#2A2566]">
              <span className="relative z-10">الشائعة</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-violet-200/60 md:bottom-2 md:h-4"
              />
            </span>
          </h2>

          <p className="mt-4 text-base font-normal leading-relaxed text-slate-600 md:text-lg">
            كل ما يحتاج الآباء معرفته قبل التسجيل برحلة طفلك معنا.
          </p>
        </motion.div>

        {/* المحتوى (الديڤ البنفسجي أصبح على اليمين، والأسئلة على اليسار) */}
        <div className="mx-auto mt-12 grid max-w-6xl gap-8 md:mt-16 lg:grid-cols-[1fr_1.7fr] lg:items-start">
          
          {/* الكارت البنفسجي (على اليمين في العرض) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative overflow-hidden rounded-[24px] bg-[#2A2566] p-7 text-white shadow-xl shadow-violet-950/10 lg:sticky lg:top-28"
          >
            {/* دوائر زخرفية خلفية هادئة */}
            <span
              aria-hidden
              className="absolute -end-12 -top-12 h-44 w-44 rounded-full bg-violet-400/20 blur-xl"
            />
            <span
              aria-hidden
              className="absolute -bottom-16 -start-12 h-44 w-44 rounded-full bg-[#6D5BD0]/30 blur-xl"
            />

            {/* أيقونة طافية ناعمة */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="relative grid h-14 w-14 place-items-center rounded-2xl bg-white/10 text-white backdrop-blur-sm border border-white/15 shadow-inner"
            >
              <MessageCircle size={26} strokeWidth={2} />
              <Sparkles
                size={14}
                className="absolute -end-1 -top-1 text-amber-300"
                strokeWidth={2.4}
              />
            </motion.div>

            <h3 className="relative mt-5 text-xl font-bold leading-snug">
              ما لقيتش إجابة سؤالك؟
            </h3>
            <p className="relative mt-2 text-sm font-normal leading-relaxed text-white/80">
              فريقنا جاهز يرد على أي استفسار، وبنساعدك تختار المسار المناسب لعمر ومستوى طفلك بكل سهولة.
            </p>

            <div className="relative mt-6 flex flex-col gap-3">
              <a
                href={WHATSAPP}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#E24A1E] px-5 py-3 text-sm font-bold text-white transition-colors duration-300 hover:bg-[#C93F17]"
              >
                كلمنا على واتساب
                <ArrowLeft
                  size={16}
                  strokeWidth={2.4}
                  className="transition-transform duration-300 group-hover:-translate-x-1"
                />
              </a>
              <Link
                to="/contact"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/5 px-5 py-3 text-sm font-bold text-white backdrop-blur-xs transition-colors duration-300 hover:bg-white/15"
              >
                صفحة التواصل
              </Link>
            </div>
          </motion.div>

          {/* قائمة الأسئلة (على اليسار في العرض) */}
          <div className="flex flex-col gap-3.5">
            {faqs.map((f, i) => (
              <FaqItem
                key={f.q}
                data={f}
                index={i}
                open={openIndex === i}
                onToggle={() => setOpenIndex(openIndex === i ? -1 : i)}
              />
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default FAQ;