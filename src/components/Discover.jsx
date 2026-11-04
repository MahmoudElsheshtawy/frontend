import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  Gamepad2,
  BookOpen,
  Lightbulb,
  Palette,
  Cat,
  Terminal,
  LayoutTemplate,
  Smartphone,
  Cpu,
  Check,
  ArrowLeft,
  MousePointerClick,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- الخط (نفس خط باقي الأقسام) ----------
   لو بتحمّل الخط في index.html احذف سطر @import من هنا. */
const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600;700&display=swap');
.dc-font { font-family: 'Readex Pro', 'Segoe UI', Tahoma, sans-serif; }
`;

const goToTracks = () =>
  document
    .getElementById("tracks")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ---------- الرحلات (نفس أسماء قسم رحلات التعلم) ---------- */
const JOURNEYS = {
  scratch: { name: "رحلة المبرمج الصغير", sub: "Scratch", age: "٦–٩ سنوات", icon: Cat },
  python: { name: "رحلة بايثون", sub: "Python", age: "١٣–١٨ سنة", icon: Terminal },
  web: { name: "رحلة تصميم المواقع", sub: "", age: "", icon: LayoutTemplate },
  apps: { name: "رحلة صناعة التطبيقات", sub: "", age: "", icon: Smartphone },
  ai: { name: "رحلة الذكاء الاصطناعي", sub: "AI", age: "", icon: Cpu },
};

/* ---------- الاهتمامات ----------
   journeys: الرحلات المقترحة لكل اهتمام (عدّلها حسب منهج الأكاديمية).
   الكلاسات مكتوبة كاملة عشان Tailwind يشوفها. */
const INTERESTS = [
  {
    id: "games",
    title: "الألعاب",
    hint: "يحب اللعب ويتساءل كيف تُصنع الألعاب",
    icon: Gamepad2,
    journeys: ["scratch", "python"],
    t: {
      iconBox: "bg-blue-100 text-blue-500",
      active: "border-blue-400 bg-blue-50/60",
      idle: "hover:border-blue-300",
      check: "bg-blue-500",
      panelIcon: "bg-blue-100 text-blue-600",
      chip: "bg-blue-50 text-blue-700",
      primary: "bg-blue-600 hover:bg-blue-700",
      ghost: "border-blue-200 text-blue-700 hover:border-blue-500 hover:bg-blue-50",
    },
  },
  {
    id: "stories",
    title: "الحكايات",
    hint: "يحب القصص ويحب أن يرويها بطريقته",
    icon: BookOpen,
    journeys: ["scratch"],
    t: {
      iconBox: "bg-orange-100 text-orange-500",
      active: "border-orange-400 bg-orange-50/60",
      idle: "hover:border-orange-300",
      check: "bg-orange-500",
      panelIcon: "bg-orange-100 text-orange-600",
      chip: "bg-orange-50 text-orange-700",
      primary: "bg-orange-600 hover:bg-orange-700",
      ghost: "border-orange-200 text-orange-700 hover:border-orange-500 hover:bg-orange-50",
    },
  },
  {
    id: "discovery",
    title: "الاكتشاف",
    hint: "كثير الأسئلة ويحب تجربة الأشياء الجديدة",
    icon: Lightbulb,
    journeys: ["ai", "python"],
    t: {
      iconBox: "bg-emerald-100 text-emerald-500",
      active: "border-emerald-400 bg-emerald-50/60",
      idle: "hover:border-emerald-300",
      check: "bg-emerald-500",
      panelIcon: "bg-emerald-100 text-emerald-600",
      chip: "bg-emerald-50 text-emerald-700",
      primary: "bg-emerald-600 hover:bg-emerald-700",
      ghost: "border-emerald-200 text-emerald-700 hover:border-emerald-500 hover:bg-emerald-50",
    },
  },
  {
    id: "design",
    title: "التصميم",
    hint: "يحب الرسم والألوان وتنسيق الأشكال",
    icon: Palette,
    journeys: ["web", "apps"],
    t: {
      iconBox: "bg-pink-100 text-pink-500",
      active: "border-pink-400 bg-pink-50/60",
      idle: "hover:border-pink-300",
      check: "bg-pink-500",
      panelIcon: "bg-pink-100 text-pink-600",
      chip: "bg-pink-50 text-pink-700",
      primary: "bg-pink-600 hover:bg-pink-700",
      ghost: "border-pink-200 text-pink-700 hover:border-pink-500 hover:bg-pink-50",
    },
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: EASE } },
};

const gridWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

/* ---------- خط الرحلة اللي بيربط الكروت (ديسكتوب بس) ---------- */
const PathLine = () => {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 1000 80"
      preserveAspectRatio="none"
      className="pointer-events-none absolute inset-x-0 top-1/2 hidden h-16 w-full -translate-y-1/2 lg:block"
      initial={reduce ? false : { clipPath: "inset(0 0 0 100%)" }}
      whileInView={{ clipPath: "inset(0 0 0 0%)" }}
      viewport={{ once: true, amount: 0.5 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
    >
      <path
        d="M990 40 C 900 8, 820 72, 740 40 S 580 8, 500 40 S 340 72, 260 40 S 100 8, 10 40"
        fill="none"
        stroke="#A99BE6"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="0.5 12"
        vectorEffect="non-scaling-stroke"
      />
    </motion.svg>
  );
};

/* ---------- الكارت الواحد ---------- */
const InterestCard = ({ data, selected, onSelect }) => {
  const Icon = data.icon;
  const t = data.t;

  return (
    <motion.button
      variants={fadeUp}
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={`relative z-10 flex flex-col items-center rounded-3xl border-2 px-3 py-6 text-center transition-colors duration-200 sm:py-7 ${
        selected ? t.active : `border-violet-100 bg-white ${t.idle}`
      }`}
    >
      {/* علامة الاختيار */}
      <span
        aria-hidden
        className={`absolute end-3 top-3 grid h-6 w-6 place-items-center rounded-full text-white transition-all duration-200 ${t.check} ${
          selected ? "scale-100 opacity-100" : "scale-75 opacity-0"
        }`}
      >
        <Check size={14} strokeWidth={3} />
      </span>

      <span
        className={`grid h-16 w-16 place-items-center rounded-2xl sm:h-[4.5rem] sm:w-[4.5rem] ${t.iconBox}`}
      >
        <Icon size={32} strokeWidth={1.8} />
      </span>

      <h3 className="mt-4 text-lg font-semibold text-[#3B3663]">{data.title}</h3>
      <p className="mt-1.5 hidden text-[13px] font-light leading-relaxed text-[#6E6890] sm:block">
        {data.hint}
      </p>
    </motion.button>
  );
};

/* ---------- لوحة الرحلة المقترحة ---------- */
const Suggestion = ({ interest }) => {
  const t = interest.t;

  return (
    <motion.div
      key={interest.id}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: EASE }}
      className="rounded-3xl border border-violet-100 bg-white p-6 sm:p-7"
    >
      <p className="text-center text-[15px] font-normal text-[#6E6890]">
        بما أن طفلك يحب <span className="font-semibold text-[#3B3663]">{interest.title}</span>، نقترح له:
      </p>

      <ul className="mt-5 grid gap-3 sm:grid-cols-2">
        {interest.journeys.map((key) => {
          const j = JOURNEYS[key];
          const JIcon = j.icon;
          return (
            <li
              key={key}
              className="flex items-center gap-3.5 rounded-2xl border border-violet-100 bg-[#FAF8FF] p-3.5"
            >
              <span
                className={`grid h-12 w-12 shrink-0 place-items-center rounded-xl ${t.panelIcon}`}
              >
                <JIcon size={24} strokeWidth={1.8} />
              </span>
              <div className="min-w-0">
                <h4 className="text-base font-semibold leading-snug text-[#3B3663]">
                  {j.name}
                </h4>
                <div className="mt-1 flex flex-wrap items-center gap-2">
                  {j.sub && (
                    <span dir="ltr" className="text-[13px] font-medium text-[#8C86A6]">
                      {j.sub}
                    </span>
                  )}
                  {j.age && (
                    <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${t.chip}`}>
                      {j.age}
                    </span>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
        <Link
          to="/register"
          state={{ interest: interest.id }}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-200 ${t.primary}`}
        >
          ابدأ الرحلة مع طفلك
          <ArrowLeft size={16} strokeWidth={2.4} />
        </Link>
        <button
          type="button"
          onClick={goToTracks}
          className={`inline-flex items-center justify-center rounded-xl border bg-white px-6 py-2.5 text-sm font-semibold transition-colors duration-200 ${t.ghost}`}
        >
          شاهد كل الرحلات
        </button>
      </div>
    </motion.div>
  );
};

/* ---------- القسم الكامل ---------- */
const Discover = () => {
  const [selectedId, setSelectedId] = useState(null);
  const selected = INTERESTS.find((i) => i.id === selectedId) || null;

  return (
    <div className="dc-font bg-[#FDFCFA] px-3 py-6 md:px-6 md:py-10">
      <style>{FONT_CSS}</style>

      <section
        id="discover"
        dir="rtl"
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F3EEFD] via-[#EBE3FB] to-[#F5F0FE] px-4 py-14 md:rounded-[3rem] md:py-20"
      >
        {/* دواير بنفسجية خفيفة في الخلفية */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-300/30" />
          <span className="absolute right-28 top-6 h-44 w-44 rounded-full bg-purple-300/20" />
          <span className="absolute -bottom-24 -left-20 h-72 w-72 rounded-full bg-violet-200/60" />
          <span className="absolute bottom-10 left-[22%] h-32 w-32 rounded-full border-2 border-violet-300/45" />
          <span className="absolute left-[8%] top-16 h-20 w-20 rounded-full border-2 border-violet-300/55" />
        </div>

        <div className="relative z-10 mx-auto max-w-5xl">
          {/* العنوان */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.5 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-[13px] font-medium text-[#7863D0]">
              اكتشف عالم طفلك
            </span>

            <h2 className="mt-4 text-4xl font-semibold leading-[1.4] text-[#4A4175] md:text-5xl">
              لنكتشف رحلة طفلك!
            </h2>

            <p className="mt-3 text-[15px] font-normal leading-relaxed text-[#7B7499] md:text-base">
              اختر ما يحبه طفلك، وسنقترح عليه الرحلة المناسبة.
            </p>
          </motion.div>

          {/* الاهتمامات */}
          <div className="relative mt-10 md:mt-12">
            <PathLine />

            <motion.div
              variants={gridWrap}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              role="group"
              aria-label="اختيار الاهتمام"
              className="relative grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-6"
            >
              {INTERESTS.map((item) => (
                <InterestCard
                  key={item.id}
                  data={item}
                  selected={selectedId === item.id}
                  onSelect={() => setSelectedId(item.id)}
                />
              ))}
            </motion.div>
          </div>

          {/* النتيجة */}
          <div className="mt-8 md:mt-10" aria-live="polite">
            <AnimatePresence mode="wait" initial={false}>
              {selected ? (
                <Suggestion key={selected.id} interest={selected} />
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center gap-2.5 rounded-3xl border-2 border-dashed border-violet-200 bg-white/60 px-6 py-7 text-center text-[15px] font-normal text-[#7B7499]"
                >
                  <MousePointerClick size={18} className="shrink-0 text-violet-400" />
                  اختر اهتمامًا من الأعلى لنقترح لك الرحلة المناسبة.
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Discover;