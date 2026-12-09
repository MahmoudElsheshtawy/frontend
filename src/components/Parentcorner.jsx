import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  CalendarDays,
  Check,
  ChevronLeft,
  ClipboardCheck,
  Hourglass,
  Lightbulb,
  Sprout,
  X,
} from "lucide-react";

/* ---------- الهوية البصرية: بنفسجي غامق + ذهبي ---------- */
const C = {
  purple: "#2D1469",
  purpleLight: "#4B2D8F",
  gold: "#E3A008",
  goldBright: "#F6BC3B",
  goldSoft: "#FDF3D8",
  lavender: "#F3EFFC",
  tile: "#EAE3FB",
  border: "#E8E1F8",
  text: "#6B6880",
  textLight: "#8B88A0",
};
const FONT = "'Cairo', system-ui, sans-serif";

/* ---------- الحركة: ناعمة وهادية (subtle) ---------- */
const EASE = [0.22, 1, 0.36, 1]; // easeOutExpo — دخول سلس من غير قفزة
const fadeUp = (reduce, delay = 0) => ({
  initial: reduce ? false : { opacity: 0, y: 12 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.3 },
  transition: { duration: 0.45, delay, ease: EASE },
});

/* ---------- المحتوى ---------- */
const ITEMS = [
  {
    id: "choose-course",
    title: "كيف أختار الكورس المناسب؟",
    icon: ClipboardCheck,
    tone: "purple",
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
    tone: "purple",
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
    tone: "purple",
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
    tone: "gold",
    intro: "فيه فرق بين شاشة بنتفرج عليها، وشاشة بنصنع بيها.",
    points: [
      "في عهد الطفل مش بيتفرج على الحكاية، هو بيشارك فيها ويصنع لعبته ومشروعه بنفسه.",
      "كل جلسة لها محطة ومخرج واضح، فالوقت قدّام الشاشة بيتحوّل لإنجاز.",
      "من مساحة ولي الأمر تتابع تقدّم طفلك: وصل لفين، واكتسب أنهي مهارات، وأنجز أنهي مشروعات.",
    ],
  },
];

const TONES = {
  purple: { fg: C.purpleLight, bg: C.tile, chip: C.lavender },
  gold: { fg: C.gold, bg: C.goldSoft, chip: C.goldSoft },
};

/* ---------- الـ Modal (Portal) ---------- */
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
      style={{ fontFamily: FONT, backgroundColor: "rgba(45,20,105,0.55)" }}
      className="fixed inset-0 z-[100] flex items-end justify-center backdrop-blur-xs sm:items-center sm:p-6"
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
        className="relative w-full max-w-lg overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:rounded-[28px]"
        initial={reduce ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {/* الشريط العلوي: تدرّج بنفسجي-ذهبي — بيمتد للهوية */}
        <div
          className="h-2 w-full"
          style={{
            background: `linear-gradient(90deg, ${C.purple}, ${C.purpleLight} 55%, ${C.goldBright})`,
          }}
        />

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          style={{ backgroundColor: C.lavender, color: C.purple }}
          className="absolute left-4 top-5 flex h-9 w-9 items-center justify-center rounded-full transition-colors hover:bg-[#EAE3FB] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#4B2D8F]"
        >
          <X className="h-5 w-5" aria-hidden />
        </button>

        <div className="max-h-[80vh] overflow-y-auto px-6 pb-8 pt-7 sm:px-8">
          {/* العنوان + الأيقونة */}
          <div className="flex items-center gap-3.5">
            <span
              className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl p-3"
              style={{ backgroundColor: tone.bg, color: tone.fg }}
            >
              <Icon className="h-7 w-7" strokeWidth={1.8} aria-hidden />
            </span>
            <h3
              id={`pc-title-${item.id}`}
              className="pl-10 text-xl font-extrabold leading-snug sm:text-2xl"
              style={{ color: C.purple }}
            >
              {item.title}
            </h3>
          </div>

          {/* الإنترود: بانر مميز بأيقونة لمبة — بيوضح إنه خلاصة الدليل */}
          <div
            className="mt-5 flex items-start gap-3 rounded-2xl border-r-4 px-4 py-3.5"
            style={{
              backgroundColor: C.goldSoft,
              borderColor: C.goldBright,
            }}
          >
            <Lightbulb className="mt-0.5 h-5 w-5 shrink-0" style={{ color: C.gold }} aria-hidden />
            <p className="text-[15px] font-bold leading-relaxed" style={{ color: C.purple }}>
              {item.intro}
            </p>
          </div>

          {/* الخطوات: مرقّمة ومتدرجة — كل خطوة واضحة لوحدها */}
          <ol className="mt-6 space-y-2.5">
            {item.points.map((p, i) => (
              <li
                key={p}
                className="flex items-start gap-3.5 rounded-2xl px-3.5 py-3 transition-colors hover:bg-[#FAF8FF]"
              >
                <span
                  className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-black"
                  style={{
                    backgroundColor: i === 0 ? C.goldBright : C.tile,
                    color: i === 0 ? C.purple : C.purpleLight,
                  }}
                >
                  {i + 1}
                </span>
                <span
                  className="text-[15px] font-semibold leading-[1.85]"
                  style={{ color: C.text }}
                >
                  {p}
                </span>
              </li>
            ))}
          </ol>

          {/* زر الإغلاق */}
          <button
            type="button"
            onClick={onClose}
            style={{ backgroundColor: C.goldBright, color: C.purple }}
            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 text-[15px] font-extrabold transition-colors hover:bg-[#E3A008] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2D8F]"
          >
            <Check className="h-4.5 w-4.5" strokeWidth={3} aria-hidden />
            فهمت، شكرًا
          </button>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
}

/* ---------- السكشن ---------- */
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
    <section
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="w-full bg-white px-4 py-12 sm:px-6 sm:py-16"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');`}</style>

      <div className="mx-auto max-w-5xl">
        {/* العنوان */}
        <motion.div
          {...fadeUp(reduce)}
          className="mx-auto flex max-w-xl flex-col items-center gap-2 text-center sm:gap-3"
        >
          <span
            className="rounded-full px-4 py-1.5 text-sm font-extrabold"
            style={{ backgroundColor: C.goldSoft, color: C.gold }}
          >
            مساحة خاصة للآباء والأمهات
          </span>

          <h2 className="text-3xl font-black leading-[1.6] sm:text-4xl lg:text-5xl">
            <span style={{ color: C.purple }}>ركن</span>{" "}
            <span style={{ color: C.gold }}>ولي الأمر</span>
          </h2>

          <p
            className="text-[15px] font-semibold leading-[1.9] sm:text-base lg:text-lg"
            style={{ color: C.text }}
          >
            دليلك الشامل لدعم وتوجيه رحلة تعلّم طفلك في عالم البرمجة والابتكار بكل ثقة.
          </p>
        </motion.div>

        {/* الكروت */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">
          {ITEMS.map((item, idx) => {
            const Icon = item.icon;
            const tone = TONES[item.tone];
            return (
              <motion.button
                key={item.id}
                type="button"
                {...fadeUp(reduce, reduce ? 0 : idx * 0.06)}
                onClick={(e) => open(item.id, e.currentTarget)}
                aria-haspopup="dialog"
                style={{ borderColor: C.border }}
                className="group flex h-full w-full flex-col items-center gap-4 rounded-3xl border bg-white px-5 pb-6 pt-7 text-center shadow-[0_14px_34px_-22px_rgba(75,45,143,0.35)] transition-[box-shadow,border-color] duration-300 hover:border-[#C9B8F0] hover:shadow-[0_18px_36px_-20px_rgba(75,45,143,0.45)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4B2D8F]"
              >
                <span
                  className="flex h-16 w-16 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-105"
                  style={{ backgroundColor: tone.bg, color: tone.fg }}
                >
                  <Icon className="h-8 w-8" strokeWidth={1.8} aria-hidden />
                </span>

                <span
                  className="text-base font-extrabold leading-snug"
                  style={{ color: C.purple }}
                >
                  {item.title}
                </span>

                <span
                  className="mt-auto inline-flex items-center gap-1 rounded-full px-4 py-1.5 text-xs font-extrabold transition-colors group-hover:bg-[#EAE3FB]"
                  style={{ backgroundColor: C.lavender, color: C.purpleLight }}
                >
                  اقرأ الدليل
                  <ChevronLeft
                    className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-x-0.5"
                    aria-hidden
                  />
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <InfoPortal key={active.id} item={active} onClose={close} reduce={reduce} />
        )}
      </AnimatePresence>
    </section>
  );
}