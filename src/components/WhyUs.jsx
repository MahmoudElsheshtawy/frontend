import React from "react";
import { motion } from "framer-motion";
import {
  Radio,
  BookOpen,
  Brain,
  GraduationCap,
  ClipboardList,
  UserRoundCheck,
  Sparkles,
  Check,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

const C = {
  purple: "#2D1469",
  purpleLight: "#49258A",
  gold: "#F5B82E",
  goldText: "#D99500",
  text: "#6B6880",
  background: "#F5F2FB",
  border: "#E9E1F5",
};

/*
  الشبكة 6 أعمدة على الشاشات الكبيرة:
  الصف 1: كارتين (3 + 3)
  الصف 2: كارت المهارات بعرض كامل
  الصف 3: ثلاث كروت (2 + 2 + 2)
  على التابلت: عمودين، وعلى الموبايل: عمود واحد.
*/
const FEATURES = [
  {
    title: "حصص مباشرة (لايف)",
    text: "حصة تفاعلية فردية + نسخة مسجّلة بعد كل حصة، فطفلك يحضر المحتوى مرتين.",
    icon: Radio,
    span: "lg:col-span-3",
  },
  {
    title: "منهج متكامل",
    text: "منهج مصمّم بواسطة متخصصين، مسار متدرّج وشهادة إتمام مع كل مستوى.",
    icon: BookOpen,
    span: "lg:col-span-3",
  },
  {
    title: "مهارات متكاملة",
    text: "نُنمّي مهارات طفلك في أكثر من جانب، مش البرمجة بس:",
    items: [
      "تفكير وحل مشكلات",
      "مهارات نفسية وثقة بالنفس",
      "مهارات حياة وعمل (Portfolio)",
      "مهارات المذاكرة والتعلم الفعال",
      "ريادة الأعمال ومبادئها الأساسية",
    ],
    icon: Brain,
    span: "sm:col-span-2 lg:col-span-6",
  },
  {
    title: "مدربون ذوو خبرة",
    text: "خبرة في سوق العمل ومؤهلون تربويًا للتعامل مع كل طفل حسب عمره.",
    icon: GraduationCap,
    span: "lg:col-span-2",
  },
  {
    title: "تقرير شهري لولي الأمر",
    text: "نقاط قوة الطفل وضعفه، تطوّره، خطة العمل والمهارات المستهدفة.",
    icon: ClipboardList,
    span: "lg:col-span-2",
  },
  {
    title: "خطط تعليمية فردية",
    text: "للطلبة اللي بيواجهوا تحديات، نصمّم خطة خاصة تناسب كل طفل.",
    icon: UserRoundCheck,
    span: "sm:col-span-2 lg:col-span-2",
  },
];

/* ==============================
   SECTION TITLE
================================ */

const SectionTitle = () => (
  <div className="mb-10 text-center sm:mb-14">
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, ease: EASE }}
      className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#E9E1F5] bg-white px-4 py-2 shadow-sm"
    >
      <Sparkles size={16} color={C.goldText} />

      <span
        style={{ color: C.goldText }}
        className="text-xs font-extrabold sm:text-sm"
      >
        ليه عهد أكاديمي؟
      </span>
    </motion.div>

    <motion.h2
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55, delay: 0.08, ease: EASE }}
      style={{ color: C.purple }}
      className="text-2xl font-black leading-relaxed sm:text-3xl lg:text-4xl"
    >
      عهد أكاديمي مختلفة في إيه؟
    </motion.h2>

    <motion.p
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
      style={{ color: C.text }}
      className="mx-auto mt-3 max-w-xl text-sm font-semibold leading-8 sm:text-base"
    >
      بنقدّم تجربة تعليمية متكاملة تجمع بين البرمجة
      وبناء الشخصية وتنمية مهارات طفلك.
    </motion.p>

    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: 65 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.2 }}
      className="mx-auto mt-5 h-1 rounded-full"
      style={{ backgroundColor: C.gold }}
    />
  </div>
);

/* ==============================
   FEATURE CARD
================================ */

const FeatureCard = ({ feature, index }) => {
  const Icon = feature.icon;
  const number = String(index + 1).padStart(2, "0");

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-35px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08, ease: EASE }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className={`group relative flex flex-col overflow-hidden rounded-3xl border bg-white p-5 shadow-[0_8px_30px_-20px_rgba(45,20,105,0.25)] transition-[border-color,box-shadow] duration-300 hover:border-[#D8C9F0] hover:shadow-[0_18px_40px_-20px_rgba(45,20,105,0.3)] sm:p-6 ${feature.span || ""}`}
      style={{ borderColor: C.border }}
    >
      {/* Decorative glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute -left-12 -top-12 h-32 w-32 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundColor: "#E8DDFB" }}
      />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          {/* Number */}
          <div
            className="relative flex h-[50px] w-[50px] shrink-0 items-center justify-center overflow-hidden rounded-2xl shadow-[0_6px_15px_rgba(45,20,105,0.2)] sm:h-[54px] sm:w-[54px]"
            style={{
              background: `linear-gradient(145deg, ${C.purpleLight}, ${C.purple})`,
            }}
          >
            <span className="relative z-10 text-lg font-black text-white sm:text-xl">
              {number}
            </span>
            <span
              aria-hidden
              className="absolute -bottom-4 -left-3 h-10 w-10 rounded-full opacity-20"
              style={{ backgroundColor: C.gold }}
            />
          </div>

          {/* Title */}
          <h3
            className="text-[15px] font-extrabold leading-[1.7] sm:text-lg"
            style={{ color: C.purple }}
          >
            {feature.title}
          </h3>
        </div>

        {/* Icon */}
        <div
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12"
          style={{ backgroundColor: "#F4F0FB", color: C.purple }}
        >
          <Icon size={23} strokeWidth={2} />
        </div>
      </div>

      {/* Divider */}
      <div className="relative z-10 my-4 h-px w-full bg-[#F0EBF7]" />

      {/* Description */}
      <p
        className="relative z-10 text-[13px] font-semibold leading-[2] sm:text-sm"
        style={{ color: C.text }}
      >
        {feature.text}
      </p>

      {/* Skills list: بتظهر بس في الكارت اللي فيه items */}
      {feature.items && (
        <ul className="relative z-10 mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
          {feature.items.map((item) => (
            <li
              key={item}
              className="flex items-center gap-2.5 rounded-xl bg-[#F7F3FD] px-3.5 py-3 text-[13px] font-bold leading-[1.7] sm:text-sm sm:[&:last-child:nth-child(odd)]:col-span-2 lg:[&:last-child:nth-child(odd)]:col-span-1"
              style={{ color: C.purple }}
            >
              <span
                aria-hidden
                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                style={{ backgroundColor: "#FFF1CC", color: C.goldText }}
              >
                <Check size={14} strokeWidth={3} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      )}

      {/* Bottom accent */}
      <div
        aria-hidden
        className="absolute bottom-0 right-0 h-1 w-0 rounded-full transition-all duration-500 group-hover:w-full"
        style={{ backgroundColor: C.gold }}
      />
    </motion.article>
  );
};

/* ==============================
   MAIN COMPONENT
================================ */

const WhyUs = () => {
  return (
    <section
      dir="rtl"
      style={{ fontFamily: FONT, backgroundColor: C.background }}
      className="relative w-full overflow-hidden py-14 sm:py-20 lg:py-24"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      {/* Background decorations */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-20 h-64 w-64 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: "#DED2F5" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full opacity-30 blur-3xl"
        style={{ backgroundColor: "#F5E7BC" }}
      />

      <div className="relative z-10 mx-auto max-w-[1100px] px-5 sm:px-7">
        <SectionTitle />

        {/* Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-6 lg:gap-6">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.title} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom note */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
          className="mx-auto mt-10 flex max-w-2xl items-center justify-center gap-3 rounded-2xl border border-[#E9E1F5] bg-white px-5 py-4 shadow-sm sm:mt-12"
        >
          <span
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
            style={{ backgroundColor: "#FFF5D9", color: C.goldText }}
          >
            <Check size={19} strokeWidth={3} />
          </span>

          <p
            className="text-center text-xs font-bold leading-7 sm:text-sm"
            style={{ color: C.purple }}
          >
            هدفنا مش بس نعلّم طفلك البرمجة، هدفنا نساعده يبني مستقبل مميز.
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default WhyUs;