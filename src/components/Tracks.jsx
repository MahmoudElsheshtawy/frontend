import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import Values from "./Values";
import {
  Gamepad2,
  BarChart3,
  Palette,
  Clock3,
  CalendarDays,
  Users,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];

const C = {
  purple: "#2D1469",
  purpleLight: "#4B2D8F",
  gold: "#E3A008",
  text: "#6B6880",
  border: "#EDE6F8",
};

const FONT = "'Cairo', sans-serif";

/* ==============================
   COURSE LOGOS
================================ */

const PythonIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10">
    <path
      fill="#3776AB"
      d="M32 5C17 5 18 12 18 18v7h15v3H12C5 28 4 36 4 42s4 11 11 11h7v-9c0-6 5-10 11-10h12c6 0 10-4 10-10V17C55 8 45 5 32 5Z"
    />
    <circle cx="26" cy="14" r="3" fill="white" />
    <path
      fill="#FFD43B"
      d="M32 59c15 0 14-7 14-13v-7H31v-3h21c7 0 8-8 8-14s-4-11-11-11h-7v9c0 6-5 10-11 10H19c-6 0-10 4-10 10v7c0 9 10 12 23 12Z"
    />
    <circle cx="38" cy="50" r="3" fill="white" />
  </svg>
);

const ScratchIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10">
    {/* block 1 */}
    <path
      d="M8 8h26a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-2 3h-4l-2-3H8a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z"
      fill="#FFAB19"
      stroke="#CF8B17"
      strokeWidth="1.5"
    />
    <circle cx="13" cy="15.5" r="2.5" fill="white" opacity=".9" />
    <rect x="19" y="13.5" width="12" height="4" rx="2" fill="white" opacity=".9" />
    {/* block 2 */}
    <path
      d="M22 29h30a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-2 3h-4l-2-3h-14a3 3 0 0 1-3-3v-9a3 3 0 0 1 3-3Z"
      fill="#4C97FF"
      stroke="#3373CC"
      strokeWidth="1.5"
    />
    <circle cx="28" cy="36.5" r="2.5" fill="white" opacity=".9" />
    <rect x="34" y="34.5" width="15" height="4" rx="2" fill="white" opacity=".9" />
    {/* block 3 */}
    <path
      d="M8 50h26a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3Z"
      fill="#9966FF"
      stroke="#774DCB"
      strokeWidth="1.5"
    />
    <rect x="12" y="53" width="18" height="3" rx="1.5" fill="white" opacity=".9" />
  </svg>
);

const HtmlIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10">
    <path fill="#E44D26" d="M9 3h46l-4 50-19 8-19-8Z" />
    <path fill="#F16529" d="M32 7h19l-4 42-15 7Z" />
    <path
      fill="white"
      d="M19 15h27l-1 6H25l1 6h18l-2 19-10 4-10-4-1-10h6l1 5 5 2 5-2 1-8H20Z"
    />
  </svg>
);

const FlutterIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10">
    <path fill="#47C5FB" d="M36 4h21L22 39 11 28Z" />
    <path fill="#40D0FD" d="M36 29h21L36 50 25 39Z" />
    <path fill="#00569E" d="m25 39 11 11-11 11-11-11Z" />
    <path fill="#00B5F8" d="M36 50h21L46 61 25 40Z" />
  </svg>
);

/* ==============================
   COURSE DATA
================================ */

const FOUNDATION = [
  {
    id: 1,
    title: "كورس المبدعين",
    english: "Scratch",
    description:
      "أول خطوة في عالم البرمجة — بأسلوب التلعيب وصناعة الألعاب والقصص.",
    age: "5 - 10 سنوات",
    duration: "3 شهور",
    sessions: "12 حصة",
    price: "4,332",
    unit: "جنيه / الكورس",
    icon: <ScratchIcon />,
    tile: "linear-gradient(135deg,#FFF3DC,#FFD58A)",
  },
  {
    id: 2,
    title: "كورس بايثون",
    english: "Python",
    description:
      "مسار متكامل لتعليم البرمجة بلغة Python من الأساسيات للمفاهيم المتقدمة.",
    age: "12 - 16 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "24 حصة",
    price: "5,205",
    unit: "جنيه / المسار",
    icon: <PythonIcon />,
    tile: "linear-gradient(135deg,#4B2D8F,#2D1469)",
  },
];

const SPECIALIZED = [
  {
    id: 3,
    title: "مسار تطوير الويب",
    english: "Web Development",
    description: "رحلة متكاملة لبناء مواقع احترافية من الصفر حتى أحدث التقنيات.",
    age: "12 - 15 سنة",
    duration: "3 كورسات",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / الكورس",
    icon: <HtmlIcon />,
  },
  {
    id: 4,
    title: "مسار تطوير الألعاب",
    english: "Game Development",
    description: "من أساسيات تطوير الألعاب إلى تصميم ألعاب احترافية قابلة للنشر.",
    age: "12 - 17 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / كل 3 شهور",
    icon: <Gamepad2 size={34} strokeWidth={2} color="#7545D5" />,
  },
  {
    id: 5,
    title: "مسار تطوير التطبيقات",
    english: "Mobile Development",
    description: "بناء تطبيقات الموبايل من الفكرة إلى النشر.",
    age: "12 - 17 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / كل 3 شهور",
    icon: <FlutterIcon />,
  },
  {
    id: 6,
    title: "مسار تحليل البيانات",
    english: "Data Analysis",
    description: "من فهم البيانات إلى اتخاذ قرارات ذكية ومدخل للذكاء الاصطناعي.",
    age: "12 - 17 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / كل 3 شهور",
    icon: <BarChart3 size={34} strokeWidth={2} color="#25A765" />,
  },
  {
    id: 7,
    title: "كورس الفن الرقمي",
    english: "Digital Art",
    description: "فن الرسم الرقمي مع قصص الصحابة — إبداع وقيم مع بعض.",
    age: "7 - 15 سنة",
    duration: "3 شهور",
    sessions: "12 حصة",
    price: "5,997",
    unit: "جنيه / الكورس",
    icon: <Palette size={34} strokeWidth={2} color="#E64B9A" />,
  },
];

/* ==============================
   SECTION HEADING
================================ */

const SectionHeading = ({ number, title }) => (
  <div className="mb-5 flex items-center gap-2 sm:mb-7">
    <div
      className="flex items-center gap-2 rounded-full px-4 py-2 text-white sm:px-5"
      style={{ backgroundColor: C.purple }}
    >
      <span
        className="flex h-6 w-6 items-center justify-center rounded-full text-sm font-black"
        style={{ backgroundColor: C.gold, color: C.purple }}
      >
        {number}
      </span>
      <h3 className="text-xs font-extrabold sm:text-sm">{title}</h3>
    </div>

    <div className="h-px flex-1 bg-[#EDE6F8]" />
  </div>
);

/* ==============================
   COURSE CARD
================================ */

const Chip = ({ icon: Icon, children }) => (
  <span className="flex items-center gap-1 rounded-full bg-[#F5F1FB] px-2 py-1 text-[10px] font-bold text-[#51476A]">
    <Icon size={11} />
    {children}
  </span>
);

const CourseCard = ({ course, index }) => {
  const { title, english, description, age, duration, sessions, price, unit, icon, tile } =
    course;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
      whileHover={{
        y: -5,
        boxShadow: "0 16px 35px -18px rgba(45,20,105,0.25)",
      }}
      className="flex h-full min-h-[220px] flex-col rounded-2xl border border-[#EDE6F8] bg-white p-4 shadow-[0_8px_24px_-16px_rgba(45,20,105,0.2)] transition-shadow sm:min-h-[230px] sm:p-5"
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <span
            dir="ltr"
            className="block text-start text-[10px] font-semibold text-[#77718B] sm:text-xs"
          >
            {english}
          </span>

          <h4
            className="mt-1 text-base font-extrabold leading-[1.7] sm:text-lg"
            style={{ color: C.purple }}
          >
            {title}
          </h4>
        </div>

        {/* Icon tile */}
        <div
          className="flex h-[58px] w-[58px] shrink-0 items-center justify-center rounded-2xl border border-[#F1ECF8] bg-white shadow-[0_5px_16px_rgba(45,20,105,0.10)] sm:h-[68px] sm:w-[68px]"
          style={tile ? { background: tile } : undefined}
        >
          {icon}
        </div>
      </div>

      {/* Description */}
      <p className="mt-3 min-h-[44px] text-right text-[12px] font-semibold leading-[1.9] text-[#77718B] sm:text-[13px]">
        {description}
      </p>

      {/* Details */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <Chip icon={Users}>{age}</Chip>
        <Chip icon={CalendarDays}>{duration}</Chip>
        <Chip icon={Clock3}>{sessions}</Chip>
      </div>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between gap-2 pt-4">
        <p className="whitespace-nowrap text-[10px] font-semibold text-[#77718B] sm:text-xs">
          <strong
            className="text-sm font-black sm:text-base"
            style={{ color: C.gold }}
          >
            {price}
          </strong>{" "}
          {unit}
        </p>

        <Link
          to="/register"
          className="flex h-8 shrink-0 items-center justify-center rounded-full px-4 text-[10px] font-bold text-white transition duration-300 hover:bg-[#4B2D8F] sm:h-9 sm:px-5 sm:text-xs"
          style={{ backgroundColor: C.purple }}
        >
          اعرف المزيد
        </Link>
      </div>
    </motion.article>
  );
};

/* ==============================
   MAIN COMPONENT
================================ */

const Tracks = () => {
  return (
    <>
    <section
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      <div className="mx-auto max-w-[1000px] px-5 sm:px-7">
        {/* Title */}
        <div className="mb-10 text-center sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.gold }}
            className="text-xs font-extrabold sm:text-sm"
          >
            الكورسات والمسارات
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.purple }}
            className="mt-2 text-2xl font-black sm:text-3xl lg:text-4xl"
          >
            كورسات ومسارات طفلك
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.text }}
            className="mx-auto mt-3 max-w-xl text-xs font-semibold leading-8 sm:text-sm"
          >
            كل كورس بأسلوب عملي وتطبيقي ومشاريع حقيقية — اضغط "اعرف المزيد" لكل
            التفاصيل والأسعار.
          </motion.p>
        </div>

        {/* Foundation */}
        <div className="mb-8 sm:mb-10">
          <SectionHeading number="1" title="مرحلة التأسيس" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
            {FOUNDATION.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>

        {/* Specialized */}
        <div>
          <SectionHeading number="2" title="مرحلة المسارات المتخصصة" />

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            {SPECIALIZED.map((course, index) => (
              <CourseCard key={course.id} course={course} index={index} />
            ))}
          </div>
        </div>
      </div>
    </section>

    <Values />
    </>
  );
};

export default Tracks;