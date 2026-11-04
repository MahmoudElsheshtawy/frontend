import React, { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";
import {
  Cat,
  Terminal,
  LayoutTemplate,
  Smartphone,
  Cpu,
  Clock,
  BookOpen,
  CalendarDays,
  Timer,
  X,
  Check,
  Rocket,
  Puzzle,
  Repeat,
  Trophy,
  Lightbulb,
  Palette,
  Braces,
  Globe,
  Bot,
  Brain,
  MousePointerClick,
  Music,
  GitBranch,
  Sparkles,
  Layers,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- الخطوط ----------
   Readex Pro: النصوص والعنوان الرئيسي
   Baloo Bhaijaan 2: أسماء الرحلات
   لو بتحمّل الخطوط في index.html احذف سطر @import من هنا. */
const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600;700&family=Baloo+Bhaijaan+2:wght@600;700;800&display=swap');
.tr-font { font-family: 'Readex Pro', 'Segoe UI', Tahoma, sans-serif; }
.tr-display { font-family: 'Baloo Bhaijaan 2', 'Readex Pro', sans-serif; }
`;

/* ---------- ألوان كل رحلة ----------
   الكلاسات مكتوبة كاملة عشان Tailwind يشوفها. */
const THEMES = {
  orange: {
    iconBox: "bg-orange-100 text-orange-500",
    metaIcon: "text-orange-400",
    age: "bg-orange-100 text-orange-700",
    hover: "hover:border-orange-300 hover:shadow-orange-200/70",
    primary: "bg-orange-600 hover:bg-orange-700",
    ghost: "border-orange-200 text-orange-700 hover:border-orange-500 hover:bg-orange-50",
    soft: "bg-orange-50",
    dot: "bg-orange-500",
    dotSoft: "bg-orange-100 text-orange-600",
    line: "bg-orange-200",
    chip: "bg-orange-50 text-orange-700 border-orange-100",
    focus: "focus:border-orange-400 focus:ring-orange-200",
    text: "text-orange-600",
  },
  blue: {
    iconBox: "bg-blue-100 text-blue-500",
    metaIcon: "text-blue-400",
    age: "bg-blue-100 text-blue-700",
    hover: "hover:border-blue-300 hover:shadow-blue-200/70",
    primary: "bg-blue-600 hover:bg-blue-700",
    ghost: "border-blue-200 text-blue-700 hover:border-blue-500 hover:bg-blue-50",
    soft: "bg-blue-50",
    dot: "bg-blue-500",
    dotSoft: "bg-blue-100 text-blue-600",
    line: "bg-blue-200",
    chip: "bg-blue-50 text-blue-700 border-blue-100",
    focus: "focus:border-blue-400 focus:ring-blue-200",
    text: "text-blue-600",
  },
  emerald: {
    iconBox: "bg-emerald-100 text-emerald-500",
    metaIcon: "text-emerald-400",
    age: "bg-emerald-100 text-emerald-700",
    hover: "hover:border-emerald-300 hover:shadow-emerald-200/70",
    primary: "bg-emerald-600 hover:bg-emerald-700",
    ghost: "border-emerald-200 text-emerald-700 hover:border-emerald-500 hover:bg-emerald-50",
    soft: "bg-emerald-50",
    dot: "bg-emerald-500",
    dotSoft: "bg-emerald-100 text-emerald-600",
    line: "bg-emerald-200",
    chip: "bg-emerald-50 text-emerald-700 border-emerald-100",
    focus: "focus:border-emerald-400 focus:ring-emerald-200",
    text: "text-emerald-600",
  },
  pink: {
    iconBox: "bg-pink-100 text-pink-500",
    metaIcon: "text-pink-400",
    age: "bg-pink-100 text-pink-700",
    hover: "hover:border-pink-300 hover:shadow-pink-200/70",
    primary: "bg-pink-600 hover:bg-pink-700",
    ghost: "border-pink-200 text-pink-700 hover:border-pink-500 hover:bg-pink-50",
    soft: "bg-pink-50",
    dot: "bg-pink-500",
    dotSoft: "bg-pink-100 text-pink-600",
    line: "bg-pink-200",
    chip: "bg-pink-50 text-pink-700 border-pink-100",
    focus: "focus:border-pink-400 focus:ring-pink-200",
    text: "text-pink-600",
  },
  violet: {
    iconBox: "bg-violet-100 text-violet-500",
    metaIcon: "text-violet-400",
    age: "bg-violet-100 text-violet-700",
    hover: "hover:border-violet-300 hover:shadow-violet-200/70",
    primary: "bg-violet-600 hover:bg-violet-700",
    ghost: "border-violet-200 text-violet-700 hover:border-violet-500 hover:bg-violet-50",
    soft: "bg-violet-50",
    dot: "bg-violet-500",
    dotSoft: "bg-violet-100 text-violet-600",
    line: "bg-violet-200",
    chip: "bg-violet-50 text-violet-700 border-violet-100",
    focus: "focus:border-violet-400 focus:ring-violet-200",
    text: "text-violet-600",
  },
};

/* ---------- الرحلات ---------- */
const tracks = [
  { title: "رحلة المبرمج الصغير", sub: "Scratch", age: "٦–٩ سنوات", icon: Cat, image: null, theme: "orange" },
  { title: "رحلة بايثون", sub: "Python", age: "١٣–١٨ سنة", icon: Terminal, image: null, theme: "blue" },
  { title: "رحلة تصميم المواقع", sub: "", age: "", icon: LayoutTemplate, image: null, theme: "emerald" },
  { title: "رحلة صناعة التطبيقات", sub: "", age: "", icon: Smartphone, image: null, theme: "pink" },
  { title: "رحلة الذكاء الاصطناعي", sub: "AI", age: "", icon: Cpu, image: null, theme: "violet" },
];

/* ---------- محتوى كل رحلة (٤ مراحل × ٣ جلسات = ١٢ جلسة) ----------
   عدّل النصوص براحتك، الهيكل ثابت: icon / title / sessions / desc / tags */
const CONTENT = {
  "رحلة المبرمج الصغير": [
    { icon: Rocket, title: "أول خطوة مع سكراتش", sessions: "الجلسات ١–٣", desc: "يتعرف طفلك على البرنامج، ويختار الشخصيات والخلفيات، ويحرّك أول شخصية بنفسه.", tags: ["واجهة البرنامج", "الشخصيات"] },
    { icon: Music, title: "حركة وصوت", sessions: "الجلسات ٤–٦", desc: "نضيف الأصوات والحوارات والحركة، ونبني قصة قصيرة متحركة.", tags: ["الحركة", "الأصوات"] },
    { icon: Repeat, title: "الأحداث والتكرار", sessions: "الجلسات ٧–٩", desc: "يتعلم كيف يتفاعل المشروع مع الضغط واللمس، وكيف يكرر الأوامر بدل كتابتها كل مرة.", tags: ["الأحداث", "التكرار"] },
    { icon: Trophy, title: "مشروع التخرج: لعبتي", sessions: "الجلسات ١٠–١٢", desc: "يصمم لعبة كاملة بنقاط ومراحل، ويعرضها على أهله.", tags: ["لعبة كاملة", "عرض المشروع"] },
  ],
  "رحلة بايثون": [
    { icon: Terminal, title: "أساسيات بايثون", sessions: "الجلسات ١–٣", desc: "كتابة أول برنامج، والمتغيرات، وأنواع البيانات، والتعامل مع إدخال المستخدم.", tags: ["المتغيرات", "الإدخال والإخراج"] },
    { icon: GitBranch, title: "القرارات والشروط", sessions: "الجلسات ٤–٦", desc: "برامج تتخذ قرارات بنفسها باستخدام if و else، ومقارنة القيم.", tags: ["if / else", "المقارنات"] },
    { icon: Repeat, title: "الحلقات والقوائم", sessions: "الجلسات ٧–٩", desc: "تكرار المهام بالحلقات، وتخزين مجموعة بيانات في قوائم والتعامل معها.", tags: ["for / while", "القوائم"] },
    { icon: Trophy, title: "مشروع التخرج", sessions: "الجلسات ١٠–١٢", desc: "يبني برنامجًا كاملًا مثل لعبة تخمين أو آلة حاسبة، ويستخدم فيه الدوال.", tags: ["الدوال", "مشروع كامل"] },
  ],
  "رحلة تصميم المواقع": [
    { icon: Layers, title: "هيكل الصفحة بـ HTML", sessions: "الجلسات ١–٣", desc: "العناوين والفقرات والصور والروابط، وبناء أول صفحة ويب.", tags: ["HTML", "الصور والروابط"] },
    { icon: Palette, title: "التلوين والتنسيق بـ CSS", sessions: "الجلسات ٤–٦", desc: "الألوان والخطوط والمسافات وترتيب العناصر لتبدو الصفحة جميلة.", tags: ["CSS", "الألوان والخطوط"] },
    { icon: MousePointerClick, title: "التفاعل بـ JavaScript", sessions: "الجلسات ٧–٩", desc: "أزرار تعمل وصفحة تستجيب لضغطات المستخدم.", tags: ["JavaScript", "الأزرار"] },
    { icon: Globe, title: "موقعي على الإنترنت", sessions: "الجلسات ١٠–١٢", desc: "يصمم موقعًا شخصيًا كاملًا وينشره برابط حقيقي يشاركه مع أصدقائه.", tags: ["موقع شخصي", "النشر"] },
  ],
  "رحلة صناعة التطبيقات": [
    { icon: Lightbulb, title: "فكرة التطبيق", sessions: "الجلسات ١–٣", desc: "يختار فكرة تطبيق ويرسم شكل الشاشات قبل أي كود.", tags: ["الفكرة", "رسم الشاشات"] },
    { icon: Palette, title: "تصميم الواجهة", sessions: "الجلسات ٤–٦", desc: "بناء الشاشات بالأزرار والنصوص والصور بشكل مرتب وسهل الاستخدام.", tags: ["الواجهات", "سهولة الاستخدام"] },
    { icon: MousePointerClick, title: "تشغيل التطبيق", sessions: "الجلسات ٧–٩", desc: "ربط الأزرار بالأوامر، وحفظ البيانات، والانتقال بين الشاشات.", tags: ["الأزرار", "حفظ البيانات"] },
    { icon: Smartphone, title: "تطبيقي على موبايلي", sessions: "الجلسات ١٠–١٢", desc: "تجربة التطبيق على الموبايل وتحسينه وعرضه على الأهل.", tags: ["التجربة", "العرض"] },
  ],
  "رحلة الذكاء الاصطناعي": [
    { icon: Brain, title: "يعني إيه ذكاء اصطناعي؟", sessions: "الجلسات ١–٣", desc: "فكرة الذكاء الاصطناعي بأمثلة من حياة الطفل اليومية، وكيف تتعلم الآلة.", tags: ["المفاهيم", "أمثلة واقعية"] },
    { icon: Sparkles, title: "نعلّم الآلة", sessions: "الجلسات ٤–٦", desc: "يجمع صورًا ويدرّب نموذجًا بسيطًا يميّز بينها.", tags: ["تدريب نموذج", "البيانات"] },
    { icon: Bot, title: "نبني شات بوت", sessions: "الجلسات ٧–٩", desc: "تصميم روبوت محادثة صغير يرد على أسئلة محددة.", tags: ["المحادثة", "الأوامر"] },
    { icon: Puzzle, title: "مشروع التخرج", sessions: "الجلسات ١٠–١٢", desc: "مشروع ذكي كامل يختاره الطفل، مع نقاش عن الاستخدام الآمن للذكاء الاصطناعي.", tags: ["مشروع ذكي", "الاستخدام الآمن"] },
  ],
};

const fade = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const gridWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const Meta = ({ icon: Icon, text, iconCls }) => (
  <div className="flex items-center gap-2 text-[13px] font-normal text-[#7B7499]">
    <Icon size={15} strokeWidth={1.9} className={`shrink-0 ${iconCls}`} />
    <span>{text}</span>
  </div>
);

/* خط الرحلة */
const JourneyLine = () => {
  const reduce = useReducedMotion();

  return (
    <motion.svg
      aria-hidden
      viewBox="0 0 320 32"
      className="mx-auto mt-2 h-6 w-56 md:w-64"
      initial={reduce ? false : { clipPath: "inset(0 0 0 100%)" }}
      whileInView={{ clipPath: "inset(0 0 0 0%)" }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 1.4, ease: EASE, delay: 0.2 }}
    >
      <path
        d="M312 16 C 286 2, 262 30, 232 16 S 180 2, 156 16 S 104 30, 78 16 S 40 6, 20 16"
        fill="none"
        stroke="#A99BE6"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeDasharray="0.5 8"
        opacity="0.85"
      />
      <circle cx="312" cy="16" r="4.5" fill="#fff" stroke="#8B78DB" strokeWidth="1.8" />
      <path d="M14 25 V7" stroke="#8B78DB" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 7 L3 11.5 L14 16 Z" fill="#A99BE6" />
    </motion.svg>
  );
};

/* ================= محتوى "اعرف أكثر" ================= */
const LearnView = ({ track, t, onRegister }) => {
  const reduce = useReducedMotion();
  const steps = CONTENT[track.title] || [];
  const Icon = track.icon;

  return (
    <>
      <div className="flex-1 overflow-y-auto">
        {/* الرأس */}
        <div className={`px-6 pb-6 pt-8 ${t.soft}`}>
          <div className="flex items-center gap-4">
            <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-white ${t.text}`}>
              <Icon size={32} strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <h3 id="track-modal-title" className="tr-display text-2xl font-bold leading-snug text-[#4A4175]">
                {track.title}
              </h3>
              <p className="mt-0.5 text-[13px] text-[#7B7499]">
                ٣ أشهر · ١٢ جلسة · جلسة كل أسبوع
              </p>
            </div>
          </div>
        </div>

        {/* الخطوات */}
        <div className="px-6 pb-4 pt-6">
          <h4 className="mb-5 text-[15px] font-semibold text-[#4A4175]">
            إيه اللي هيتعلمه طفلك، خطوة بخطوة
          </h4>

          <ol className="relative">
            {steps.map((s, i) => {
              const StepIcon = s.icon;
              const last = i === steps.length - 1;

              return (
                <motion.li
                  key={s.title}
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: EASE, delay: 0.1 + i * 0.09 }}
                  className="relative flex gap-4 pb-6 last:pb-2"
                >
                  {/* العمود: الدائرة + الخط */}
                  <div className="flex flex-col items-center">
                    <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-white ${t.dot}`}>
                      <span className="text-sm font-bold">{["١", "٢", "٣", "٤", "٥", "٦"][i]}</span>
                    </span>
                    {!last && (
                      <motion.span
                        aria-hidden
                        initial={reduce ? false : { scaleY: 0 }}
                        animate={{ scaleY: 1 }}
                        style={{ originY: 0 }}
                        transition={{ duration: 0.45, ease: EASE, delay: 0.25 + i * 0.09 }}
                        className={`mt-1 w-0.5 flex-1 rounded-full ${t.line}`}
                      />
                    )}
                  </div>

                  {/* البطاقة */}
                  <div className="min-w-0 flex-1 rounded-2xl border border-[#EFEAFA] bg-white p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-2.5">
                        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-xl ${t.dotSoft}`}>
                          <StepIcon size={17} strokeWidth={2} />
                        </span>
                        <h5 className="tr-display text-[17px] font-bold leading-snug text-[#4A4175]">
                          {s.title}
                        </h5>
                      </div>
                      <span className="shrink-0 pt-1 text-[11px] font-medium text-[#8C86A6]">
                        {s.sessions}
                      </span>
                    </div>

                    <p className="mt-2.5 text-[13px] leading-relaxed text-[#7B7499]">
                      {s.desc}
                    </p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {s.tags.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${t.chip}`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>

      {/* الشريط السفلي */}
      <div className="flex items-center justify-between gap-3 border-t border-[#EFEAFA] bg-white px-6 py-4">
        <p className="text-[13px] text-[#8C86A6]">جاهز تبدأ الرحلة؟</p>
        <button
          type="button"
          onClick={onRegister}
          className={`rounded-xl px-6 py-2.5 text-[13px] font-semibold text-white transition-colors ${t.primary}`}
        >
          سجّل الآن
        </button>
      </div>
    </>
  );
};

/* ================= نموذج "سجّل الآن" ================= */
const RegisterView = ({ track, t, onClose }) => {
  const [form, setForm] = useState({
    parent: "",
    phone: "",
    age: "",
    track: track.title,
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const err = {};
    if (!form.parent.trim()) err.parent = "اكتب اسم ولي الأمر";
    if (!/^[0-9٠-٩+\s]{10,15}$/.test(form.phone.trim())) err.phone = "اكتب رقم موبايل صحيح";
    if (!form.age.trim()) err.age = "اكتب عمر الطفل";
    setErrors(err);
    if (Object.keys(err).length) return;

    // TODO: ابعت البيانات هنا (API / Google Sheet / واتساب)
    console.log("registration:", form);
    setSent(true);
  };

  const inputCls = `w-full rounded-xl border border-[#E6DFF8] bg-white px-4 py-2.5 text-sm text-[#4A4175] outline-none transition focus:ring-2 ${t.focus}`;

  if (sent) {
    return (
      <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
        <motion.span
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE }}
          className={`grid h-16 w-16 place-items-center rounded-full text-white ${t.dot}`}
        >
          <Check size={30} strokeWidth={2.4} />
        </motion.span>
        <h3 id="track-modal-title" className="tr-display mt-5 text-2xl font-bold text-[#4A4175]">
          وصلنا طلبك
        </h3>
        <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#7B7499]">
          هنتواصل معاك على الرقم اللي كتبته لتأكيد الحجز في {form.track}.
        </p>
        <button
          type="button"
          onClick={onClose}
          className={`mt-7 rounded-xl px-8 py-2.5 text-[13px] font-semibold text-white transition-colors ${t.primary}`}
        >
          تمام
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="flex flex-1 flex-col overflow-y-auto">
      <div className={`px-6 pb-5 pt-8 ${t.soft}`}>
        <h3 id="track-modal-title" className="tr-display text-2xl font-bold text-[#4A4175]">
          سجّل في {track.title}
        </h3>
        <p className="mt-1 text-[13px] text-[#7B7499]">
          املأ البيانات وهنتواصل معاك لتأكيد الحجز.
        </p>
      </div>

      <div className="space-y-4 px-6 py-6">
        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[#4A4175]">اسم ولي الأمر</span>
          <input value={form.parent} onChange={set("parent")} className={inputCls} autoComplete="name" />
          {errors.parent && <span className="mt-1 block text-xs text-rose-600">{errors.parent}</span>}
        </label>

        <label className="block">
          <span className="mb-1.5 block text-[13px] font-medium text-[#4A4175]">رقم الموبايل</span>
          <input
            value={form.phone}
            onChange={set("phone")}
            dir="ltr"
            inputMode="tel"
            autoComplete="tel"
            className={`${inputCls} text-right`}
          />
          {errors.phone && <span className="mt-1 block text-xs text-rose-600">{errors.phone}</span>}
        </label>

        <div className="grid grid-cols-2 gap-3">
          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#4A4175]">عمر الطفل</span>
            <input value={form.age} onChange={set("age")} inputMode="numeric" className={inputCls} />
            {errors.age && <span className="mt-1 block text-xs text-rose-600">{errors.age}</span>}
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[13px] font-medium text-[#4A4175]">الرحلة</span>
            <select value={form.track} onChange={set("track")} className={inputCls}>
              {tracks.map((x) => (
                <option key={x.title} value={x.title}>
                  {x.title}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <div className="mt-auto border-t border-[#EFEAFA] px-6 py-4">
        <button
          type="submit"
          className={`w-full rounded-xl px-6 py-3 text-sm font-semibold text-white transition-colors ${t.primary}`}
        >
          أرسل طلب التسجيل
        </button>
      </div>
    </form>
  );
};

/* ================= البورتال ================= */
const TrackModal = ({ modal, setModal }) => {
  const { mode, track } = modal;
  const t = THEMES[track.theme];
  const close = () => setModal(null);

  /* Esc يقفل + منع سكرول الصفحة تحت */
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && close();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return createPortal(
    <motion.div
      className="tr-font fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-4"
      dir="rtl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      <div
        aria-hidden
        onClick={close}
        className="absolute inset-0 bg-[#2E2750]/40 backdrop-blur-sm"
      />

      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="track-modal-title"
        initial={{ opacity: 0, y: 24, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 24, scale: 0.98 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="relative flex max-h-[92vh] w-full max-w-xl flex-col overflow-hidden rounded-t-[2rem] bg-white shadow-2xl sm:rounded-[2rem]"
      >
        <button
          type="button"
          onClick={close}
          aria-label="إغلاق"
          className="absolute left-4 top-4 z-10 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-[#7B7499] transition-colors hover:bg-white hover:text-[#4A4175]"
        >
          <X size={18} />
        </button>

        {mode === "learn" ? (
          <LearnView
            key="learn"
            track={track}
            t={t}
            onRegister={() => setModal({ mode: "register", track })}
          />
        ) : (
          <RegisterView key="register" track={track} t={t} onClose={close} />
        )}
      </motion.div>
    </motion.div>,
    document.body
  );
};

/* ================= القسم ================= */
const Tracks = () => {
  const [modal, setModal] = useState(null); // { mode: "learn" | "register", track }

  return (
    <div className="tr-font bg-[#FDFCFA] px-3 py-6 md:px-6 md:py-10">
      <style>{FONT_CSS}</style>

      <section
        id="tracks"
        dir="rtl"
        className="relative mx-auto max-w-[1400px] overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#F3EEFD] via-[#EBE3FB] to-[#F5F0FE] px-4 py-16 md:rounded-[3rem] md:py-24"
      >
        {/* دواير بنفسجية متداخلة في الخلفية */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute -right-20 -top-24 h-80 w-80 rounded-full bg-violet-300/30" />
          <span className="absolute right-32 top-4 h-56 w-56 rounded-full bg-purple-300/25" />
          <span className="absolute -left-28 top-1/3 h-72 w-72 rounded-full bg-violet-200/70" />
          <span className="absolute left-12 top-[44%] h-36 w-36 rounded-full bg-indigo-300/20" />
          <span className="absolute -bottom-28 right-1/4 h-80 w-80 rounded-full bg-purple-200/60" />
          <span className="absolute bottom-6 right-[38%] h-44 w-44 rounded-full bg-violet-300/25" />
          <span className="absolute left-[8%] top-14 h-24 w-24 rounded-full border-2 border-violet-300/60" />
          <span className="absolute bottom-20 left-[20%] h-40 w-40 rounded-full border-2 border-violet-300/45" />
          <span className="absolute right-[6%] top-1/2 h-16 w-16 rounded-full border-2 border-purple-300/50" />
        </div>

        <div className="relative z-10">
          {/* العنوان */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="inline-block rounded-full border border-violet-200 bg-white/80 px-4 py-1.5 text-[13px] font-medium text-[#7863D0]">
              مسارات التعلم
            </span>

            <h2 className="mt-4 text-4xl font-semibold leading-[1.4] text-[#4A4175] md:text-5xl">
              رحلات التعلم
            </h2>

            <JourneyLine />

            <p className="mx-auto mt-1 max-w-md text-[15px] font-normal leading-relaxed text-[#7B7499] md:text-base">
              اختر الرحلة المناسبة لسن طفلك واهتماماته.
            </p>
          </motion.div>

          {/* الكروت */}
          <motion.div
            variants={gridWrap}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-5"
          >
            {tracks.map((c) => {
              const Icon = c.icon;
              const t = THEMES[c.theme];

              return (
                <motion.article
                  key={c.title}
                  variants={fade}
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: EASE }}
                  className={`flex w-full flex-col rounded-3xl border border-[#E6DFF8] bg-white p-6 shadow-[0_2px_6px_rgba(139,120,219,0.08)] transition-shadow hover:shadow-xl sm:w-[calc(50%-10px)] lg:w-[calc(33.333%-14px)] ${t.hover}`}
                >
                  {/* الرأس */}
                  <div className="flex items-center gap-3.5">
                    <span
                      className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${t.iconBox}`}
                    >
                      {c.image ? (
                        <img src={c.image} alt={c.title} className="h-9 w-9 object-contain" />
                      ) : (
                        <Icon size={28} strokeWidth={1.9} />
                      )}
                    </span>

                    <div className="min-w-0">
                      <h3 className="tr-display text-xl font-bold leading-snug text-[#4A4175]">
                        {c.title}
                      </h3>
                      {c.sub && (
                        <p dir="ltr" className="text-start text-[13px] font-medium text-[#8C86A6]">
                          {c.sub}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* العمر */}
                  {c.age && (
                    <span className={`mt-3.5 w-fit rounded-full px-3 py-1 text-xs font-semibold ${t.age}`}>
                      {c.age}
                    </span>
                  )}

                  {/* التفاصيل */}
                  <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-2.5 border-t border-[#EFEAFA] pt-5">
                    <Meta icon={Clock} text="٣ أشهر" iconCls={t.metaIcon} />
                    <Meta icon={BookOpen} text="١٢ جلسة" iconCls={t.metaIcon} />
                    <Meta icon={CalendarDays} text="جلسة / أسبوع" iconCls={t.metaIcon} />
                    <Meta icon={Timer} text="٢.٥ ساعة" iconCls={t.metaIcon} />
                  </div>

                  {/* الأزرار */}
                  <div className="mt-auto flex gap-2.5 pt-6">
                    <button
                      type="button"
                      onClick={() => setModal({ mode: "learn", track: c })}
                      className={`flex-1 rounded-xl border bg-white px-3 py-2.5 text-[13px] font-semibold transition-colors ${t.ghost}`}
                    >
                      اعرف أكثر
                    </button>
                    <button
                      type="button"
                      onClick={() => setModal({ mode: "register", track: c })}
                      className={`flex-1 rounded-xl px-3 py-2.5 text-[13px] font-semibold text-white transition-colors ${t.primary}`}
                    >
                      سجّل الآن
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {modal && <TrackModal key="track-modal" modal={modal} setModal={setModal} />}
      </AnimatePresence>
    </div>
  );
};


/* ---------- خريطة الطريق: الخطوات الخمس بنفس ألوان وأيقونات التراكس ---------- */
const stepColor = {
  orange: "#FB923C",
  blue: "#60A5FA",
  emerald: "#34D399",
  pink: "#F472B6",
  violet: "#A78BFA",
};

const stepDesc = {
  "رحلة المبرمج الصغير":
    "من أول بلوك برمجي — شخصيات وحركة وأصوات وقصص تفاعلية بالسحب والإفلات، وينتهي بتصميم لعبته الخاصة.",
  "رحلة بايثون":
    "من المتغيرات للشروط والحلقات والدوال — كتابة برامج حقيقية بلغة بايثون ومشروع تخرج كامل.",
  "رحلة تصميم المواقع":
    "من هيكل الصفحة بـ HTML للتنسيق بـ CSS والتفاعل بـ JavaScript — حتى ينشر موقعه الشخصي على الإنترنت.",
  "رحلة صناعة التطبيقات":
    "من فكرة التطبيق ورسم الشاشات لتصميم الواجهات وتشغيلها — حتى يجرب تطبيقه على موبايله.",
  "رحلة الذكاء الاصطناعي":
    "من مفهوم الذكاء الاصطناعي لتدريب نموذج وبناء شات بوت — وينتهي بمشروع ذكي ونقاش عن الاستخدام الآمن.",
};

const roadmapSteps = tracks.map((t, i) => ({
  id: ["٠١", "٠٢", "٠٣", "٠٤", "٠٥"][i],
  title: t.title,
  desc: stepDesc[t.title],
  icon: t.icon,
  color: stepColor[t.theme],
}));

const LearningJourney = () => {
  return (
    <div dir="rtl" className="w-full">
      <Tracks />

      {/* 2. خريطة الطريق */}
      <section
        id="roadmap"
        dir="rtl"
        className="relative overflow-hidden bg-[#1B2333] px-4 py-16 md:py-24"
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600;700&display=swap');
          .roadmap-font { font-family: 'Readex Pro', 'Segoe UI', Tahoma, sans-serif; }
        `}</style>

        {/* ديكور خفيف: دواير مضيئة */}
        <div aria-hidden className="pointer-events-none absolute inset-0">
          <span className="absolute -top-24 -right-24 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl" />
          <span className="absolute top-1/3 -left-24 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <span className="absolute -bottom-28 right-1/3 h-80 w-80 rounded-full bg-violet-400/10 blur-3xl" />
        </div>

        <div className="roadmap-font relative z-10 mx-auto max-w-4xl">
          {/* العنوان */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.4 }}
            className="text-center"
          >
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              رحلة طفلك نحو إتقان التكنولوجيا
            </h2>
            <span
              aria-hidden
              className="mx-auto mt-4 block h-1 w-20 rounded-full bg-gradient-to-l from-amber-400 to-amber-200"
            />
            <p className="mx-auto mt-5 max-w-xl text-sm font-normal leading-loose text-slate-400 md:text-base">
              خمس مراحل متدرجة تأخذ طفلك من أول بلوك برمجي حتى بناء تطبيقات
              وذكاء اصطناعي.
            </p>
          </motion.div>

          {/* الخط الرأسي المتقطع */}
          <div className="relative mt-14">
            <div
              aria-hidden
              className="absolute bottom-4 left-5 top-2 w-[2px] bg-[repeating-linear-gradient(to_bottom,rgba(255,255,255,0.28)_0_6px,transparent_6px_14px)] md:left-1/2 md:-translate-x-1/2"
            />

            <div className="space-y-10 md:space-y-14">
              {roadmapSteps.map((s, i) => {
                const Icon = s.icon;
                const isEven = i % 2 === 1;

                return (
                  <motion.div
                    key={s.id}
                    variants={fade}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, amount: 0.4 }}
                    className={`relative flex ${
                      isEven ? "md:justify-start" : "md:justify-end"
                    }`}
                  >
                    {/* النقطة الملونة على الخط */}
                    <span
                      aria-hidden
                      className="absolute left-5 top-7 z-10 h-4 w-4 -translate-x-1/2 rounded-full ring-4 ring-[#1B2333] md:left-1/2"
                      style={{
                        backgroundColor: s.color,
                        boxShadow: `0 0 14px 2px ${s.color}66`,
                      }}
                    />

                    {/* الكارت الزجاجي */}
                    <article className="relative ml-12 w-full overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-colors hover:bg-white/[0.08] md:ml-0 md:w-[calc(50%-3.5rem)]">
                      {/* الرقم الكبير في الخلفية */}
                      <span
                        aria-hidden
                        className="absolute -top-4 end-4 select-none text-7xl font-black md:text-8xl"
                        style={{ color: s.color, opacity: 0.1 }}
                      >
                        {s.id}
                      </span>

                      {/* الأيقونة بلون الرحلة */}
                      <span
                        className="grid h-10 w-10 place-items-center rounded-xl"
                        style={{ backgroundColor: `${s.color}1f`, color: s.color }}
                      >
                        <Icon size={20} strokeWidth={1.8} />
                      </span>

                      <h3 className="mt-4 text-lg font-bold leading-snug text-white md:text-xl">
                        {s.id}. {s.title}
                      </h3>
                      <p className="mt-2.5 text-sm font-normal leading-relaxed text-slate-400">
                        {s.desc}
                      </p>
                    </article>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* زر الرجوع للمسارات */}
          <motion.div
            variants={fade}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="mt-14 text-center"
          >
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("tracks")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="rounded-full bg-amber-400 px-8 py-3 text-sm font-bold text-[#1B2333] transition-colors hover:bg-amber-300"
            >
              اختار المسار المناسب الآن
            </button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LearningJourney;