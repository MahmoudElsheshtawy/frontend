import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  BookOpen,
  CalendarDays,
  Check,
  ChevronLeft,
  ClipboardCheck,
  Hourglass,
  Sprout,
  Star,
  X,
  Sparkles,
} from "lucide-react";
 
/* ---------- Palette (matches the site: green + cream) ---------- */
const C = {
  cream: "#FBF6EA",
  paper: "#FFFDF7",
  green: "#4F8A3C",
  greenDeep: "#2F5D2A",
  greenSoft: "#EAF3E3",
  gold: "#E9B949",
  amber: "#E8892B",
  amberSoft: "#FCF0E1",
  ink: "#3B3226",
  muted: "#7A6A55",
  line: "#B9D3A8",
};
 
/* ---------- Content ---------- */
const ITEMS = [
  {
    id: "choose-course",
    title: "كيف أختار الكورس المناسب؟",
    icon: ClipboardCheck,
    tone: "green",
    intro: "كل طفل له طريقه، والمهم نبدأ من اللي بيحبه.",
    points: [
      "ابدأ بسؤال بسيط: طفلك بيحب إيه؟ الألعاب، الحكايات، الاختراعات، ولا التصميم؟",
      "حسب اختيارك، الموقع يرشّح لك المسارات الأقرب لاهتمامات طفلك.",
      "طفل بيحب الألعاب؟ طريقه يبدأ من Scratch. وطفل عنده خبرة سابقة وبيحب Python؟ نوجّهه لرحلة مختلفة.",
      "في صفحة كل رحلة هتلاقي العمر المناسب، وعدد الجلسات، والمشروعات، والمخرجات التعليمية.",
    ],
  },
  {
    id: "start-age",
    title: "متى يبدأ طفلي؟",
    icon: CalendarDays,
    tone: "green",
    intro: "عهد أكاديمي لأطفال من ٥ إلى ١٧ سنة، والرحلة بتختلف حسب العمر والخبرة.",
    points: [
      "كل رحلة تعليمية مكتوب فيها العمر المناسب، فتقدر تعرف قبل ما تشترك.",
      "الطفل اللي ما جرّبش البرمجة قبل كده يبدأ من أساسيات Scratch.",
      "لو طفلك عنده خبرة سابقة، فيه رحلة مختلفة بتوجّهه لمستوى يناسبه.",
    ],
  },
  {
    id: "motivate",
    title: "كيف أحفّزه على التعلم؟",
    icon: Sprout,
    tone: "green",
    intro: "الطفل بيتحمس لما يحس إنه بطل الحكاية.",
    points: [
      "الحكايات جزء من التعلم: بعد قصة نوح عليه السلام مثلًا، يظهر له تحدٍّ يحوّلها لفكرة لعبة.",
      "في متحف إبداعات الأطفال يشوف أطفالًا زيه صنعوا ألعابًا وقصصًا ومشروعات حقيقية.",
      "كل محطة يخلّصها بتفتح له جزءًا جديدًا من خريطته، والنجوم بتمثّل إنجازاته.",
      "اسأل طفلك عن مشروعه واطلب منه يعرضه لك، فده بيزوّد فخره بنفسه.",
    ],
  },
  {
    id: "screen-time",
    title: "توازن وقت الشاشة؟",
    icon: Hourglass,
    tone: "amber",
    intro: "فيه فرق بين شاشة بنتفرج عليها، وشاشة بنصنع بيها.",
    points: [
      "في عهد الطفل مش بيتفرج على الحكاية، هو بيشارك فيها ويصنع لعبته ومشروعه بنفسه.",
      "كل جلسة لها محطة ومخرج واضح، فالوقت قدّام الشاشة بيتحوّل لإنجاز.",
      "من مساحة ولي الأمر تتابع تقدّم طفلك: وصل لفين، واكتسب أنهي مهارات، وأنجز أنهي مشروعات.",
    ],
  },
];
 
const TONES = {
  green: { fg: C.green, bg: C.greenSoft },
  amber: { fg: C.amber, bg: C.amberSoft },
};
 
/* ---------- Portal modal (بزر إغلاق فقط) ---------- */
function InfoPortal({ item, onClose, reduce }) {
  const closeRef = useRef(null);
  const tone = TONES[item.tone];
  const Icon = item.icon;
 
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);
 
  return createPortal(
    <motion.div
      dir="rtl"
      className="fixed inset-0 z-[100] flex items-end justify-center bg-[#2B2418]/50 p-0 backdrop-blur-xs sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: reduce ? 0 : 0.2 }}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby={`pc-title-${item.id}`}
        className="relative w-full max-w-lg overflow-hidden rounded-t-[28px] bg-[#FFFDF7] shadow-2xl sm:rounded-[28px]"
        initial={reduce ? false : { opacity: 0, scale: 0.96, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 15 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {/* شريط تلوين علوي */}
        <div className="h-2 w-full" style={{ backgroundColor: tone.fg }} />
 
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-4 top-5 flex h-9 w-9 items-center justify-center rounded-full bg-[#F3EEDC]/60 text-[#7A6A55] transition-colors hover:bg-[#F3EEDC] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4F8A3C]"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>
 
        <div className="max-h-[80vh] overflow-y-auto px-6 pb-8 pt-7 sm:px-8">
          <div className="flex items-center gap-3">
            <span
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl shadow-xs"
              style={{ backgroundColor: tone.bg, color: tone.fg }}
            >
              <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden />
            </span>
            <h3
              id={`pc-title-${item.id}`}
              className="pl-10 text-xl font-extrabold leading-snug"
              style={{ color: C.ink }}
            >
              {item.title}
            </h3>
          </div>
 
          <p
            className="mt-4 rounded-2xl px-4 py-3.5 text-[15px] font-semibold leading-relaxed shadow-xs"
            style={{ backgroundColor: tone.bg, color: C.greenDeep }}
          >
            {item.intro}
          </p>
 
          <ul className="mt-5 space-y-3.5">
            {item.points.map((p) => (
              <li key={p} className="flex items-start gap-3">
                <span
                  className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full shadow-xs"
                  style={{ backgroundColor: tone.fg }}
                >
                  <Check className="h-3 w-3 text-white" strokeWidth={3} aria-hidden />
                </span>
                <span className="text-[15px] leading-relaxed" style={{ color: C.ink }}>
                  {p}
                </span>
              </li>
            ))}
          </ul>
 
          {/* زر إغلاق فقط في الأسفل */}
          <div className="mt-8">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex w-full items-center justify-center rounded-2xl bg-[#F3EEDC]/70 py-3.5 text-[15px] font-bold text-[#3B3226] transition-colors hover:bg-[#EADBBE] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A3C]"
            >
              إغلاق القصة
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}
 
/* ---------- Section ---------- */
export default function ParentCorner({ onAction }) {
  const reduce = useReducedMotion();
  const [activeId, setActiveId] = useState(null);
  const triggerRef = useRef(null);
  const active = ITEMS.find((i) => i.id === activeId);
 
  const open = (id, el) => {
    triggerRef.current = el;
    setActiveId(id);
  };
  const close = () => {
    setActiveId(null);
    triggerRef.current?.focus?.();
  };
 
  return (
    <section dir="rtl" className="w-full px-4 py-12 sm:px-6">
      {/* الديف المميز بتصميم فخم وإطار تزييني هادئ */}
      <div
        className="relative mx-auto max-w-5xl overflow-hidden rounded-[36px] border border-[#E5DAC0] px-5 py-12 shadow-xl shadow-[#3B3226]/5 sm:px-10 sm:py-16"
        style={{ background: `linear-gradient(135deg, ${C.cream} 0%, #F5EEDD 50% , #EDE4CC 100%)` }}
      >
        {/* دوائر خلفية مضيئة لإعطاء طابع تفاعلي ودافئ */}
        <div
          aria-hidden
          className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full opacity-40 blur-3xl"
          style={{ backgroundColor: C.greenSoft }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -right-20 h-72 w-72 rounded-full opacity-30 blur-3xl"
          style={{ backgroundColor: C.amberSoft }}
        />
 
        {/* العنوان المميز */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative mx-auto max-w-xl text-center"
        >
          {/* شارة علوية مميزة */}
          <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D5C5A1] bg-[#FFFDF7]/80 px-4 py-1.5 shadow-xs backdrop-blur-xs">
            <Sparkles className="h-4 w-4 text-[#E8892B]" aria-hidden />
            <span className="text-xs font-bold tracking-wide" style={{ color: C.greenDeep }}>
              مساحة خاصة للآباء والأمهات
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl" style={{ color: C.ink }}>
            ركن <span className="relative inline-block text-[#4F8A3C]">ولي الأمر</span>
          </h2>
          
          <p className="mt-3 text-base font-medium leading-relaxed sm:text-lg" style={{ color: C.muted }}>
            دليلك الشامل لدعم وتوجيه رحلة تعلّم طفلك في عالم البرمجة والابتكار بكل ثقة.
          </p>
        </motion.div>
 
        {/* الكروت (المحطات) */}
        <motion.ul
          className="relative mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
        >
          {ITEMS.map((item) => {
            const Icon = item.icon;
            const tone = TONES[item.tone];
            return (
              <motion.li
                key={item.id}
                className="relative z-10"
                variants={{
                  hidden: reduce ? { opacity: 1 } : { opacity: 0, y: 15 },
                  show: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
                }}
              >
                <button
                  type="button"
                  onClick={(e) => open(item.id, e.currentTarget)}
                  aria-haspopup="dialog"
                  className="group flex h-full w-full flex-col items-center gap-4 rounded-3xl bg-[#FFFDF7] px-5 pb-6 pt-8 text-center shadow-[0_4px_20px_rgba(59,50,38,0.06)] ring-1 ring-[#E8E0CB] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(59,50,38,0.12)] hover:ring-[#4F8A3C]/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F8A3C]"
                >
                  <span
                    className="flex h-16 w-16 items-center justify-center rounded-2xl shadow-xs transition-transform duration-300 group-hover:scale-105"
                    style={{ backgroundColor: tone.bg, color: tone.fg }}
                  >
                    <Icon className="h-8 w-8" strokeWidth={1.7} aria-hidden />
                  </span>
                  
                  <span
                    className="text-base font-extrabold leading-snug"
                    style={{ color: C.ink }}
                  >
                    {item.title}
                  </span>
 
                  <span
                    className="mt-auto inline-flex items-center gap-1 rounded-xl bg-[#F8F4EA] px-3 py-1.5 text-xs font-bold transition-colors group-hover:bg-[#EFE5CC]"
                    style={{ color: tone.fg }}
                  >
                    اقرأ الدليل
                    <ChevronLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
                  </span>
                </button>
              </motion.li>
            );
          })}
        </motion.ul>
 
        {/* النجمة الزخرفية في الأسفل */}
        <div
          aria-hidden
          className="relative mt-8 hidden items-center justify-start sm:flex"
        >
          <Star className="h-5 w-5 animate-pulse" style={{ color: C.gold, fill: C.gold }} />
        </div>
      </div>
 
      <AnimatePresence>
        {active && (
          <InfoPortal
            key={active.id}
            item={active}
            onClose={close}
            reduce={reduce}
          />
        )}
      </AnimatePresence>
    </section>
  );
}