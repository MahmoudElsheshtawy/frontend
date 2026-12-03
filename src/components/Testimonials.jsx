import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { RegistrationModal } from "./Hero";
import {
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
  Heart,
  Rocket,
  Brain,
  Award,
  ClipboardCheck,
  TrendingUp,
  Sparkles,
  Smile,
  CalendarCheck,
  Users,
  Wallet,
  MessagesSquare,
  UserRound,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";
const AUTO_DELAY = 3000; // سكرول تلقائي كل 3 ثواني
const GAP = 20; // المسافة بين الكروت (px) — لازم تساوي --gap في الـ CSS تحت

const C = {
  purple: "#2D1469",
  gold: "#F5B82E",
  goldText: "#E3A008",
  text: "#3B3552",
  muted: "#6B6880",
  border: "#EDE6F8",
};

/* ألوان الأيقونات (نفس ألوان لوجوهات الكورسات) */
const COLORS = {
  violet: "#7545D5",
  pink: "#E64B9A",
  green: "#25A765",
  blue: "#3C8DD9",
  orange: "#F59E0B",
};

const REVIEWS = [
  {
    name: "أ/ سارة",
    role: "والدة طالب (10 سنوات)",
    letter: "س",
    accent: COLORS.violet,
    avatar: ["#7545D5", "#4B2D8F"],
    text: "أكثر حاجة أعجبتني الربط بين البرمجة وقصص الأنبياء، ابني بقى متحمس للبرمجة وفي نفس الوقت بيتعلّم قيم عظيمة.",
    tags: [
      { icon: Heart, label: "قيم وقصص الأنبياء", color: COLORS.pink },
      { icon: Rocket, label: "حماس للبرمجة", color: COLORS.violet },
    ],
  },
  {
    name: "أ/ أحمد",
    role: "والد طالب (12 سنة)",
    letter: "أ",
    accent: COLORS.orange,
    avatar: ["#F5B82E", "#E0900A"],
    text: "ابني تطور جدًا في التركيز والتفكير المنطقي، وبقى عنده ثقة أكبر في نفسه وبيحب يعرض مشاريعه.",
    tags: [
      { icon: Brain, label: "تفكير منطقي", color: COLORS.violet },
      { icon: Award, label: "ثقة بالنفس", color: COLORS.orange },
    ],
  },
  {
    name: "أ/ مريم",
    role: "والدة طالب (9 سنوات)",
    letter: "م",
    accent: COLORS.pink,
    avatar: ["#E64B9A", "#B3306F"],
    text: "التقارير الشهرية بتفيدني جدًا، بتوضّح نقاط قوة ابني والتحديات اللي محتاج نشتغل عليها وخطة الشهر الجاي.",
    tags: [
      { icon: ClipboardCheck, label: "تقارير شهرية", color: COLORS.green },
      { icon: TrendingUp, label: "خطة واضحة", color: COLORS.blue },
    ],
  },
  {
    name: "أ/ خالد",
    role: "والد طالب (11 سنة)",
    letter: "خ",
    accent: COLORS.green,
    avatar: ["#25A765", "#157A48"],
    text: "المدربون محترفين جدًا، وبيعرفوا يتعاملوا مع شخصية كل طفل بطريقة تربوية مميزة ومناسبة لعمره.",
    tags: [
      { icon: Award, label: "مدربون محترفون", color: COLORS.orange },
      { icon: Heart, label: "تعامل تربوي", color: COLORS.pink },
    ],
  },
  {
    name: "أ/ هبة",
    role: "والدة طالبة (11 سنة)",
    letter: "ه",
    accent: COLORS.blue,
    avatar: ["#3C8DD9", "#235FA3"],
    text: "ابنتي اتعلمت البرمجة وبنت مشاريع مبدعة، وكمان بقت أكثر صبرًا ومسؤولية بعد الأنشطة المرتبطة بالقصص.",
    tags: [
      { icon: Sparkles, label: "مشاريع مبدعة", color: COLORS.orange },
      { icon: Smile, label: "صبر ومسؤولية", color: COLORS.green },
    ],
  },
];

// آخر عنصر في الشريط = كارت الدعوة
const ITEMS = [...REVIEWS, { cta: true }];
const N = ITEMS.length;

// 3 نسخ ورا بعض عشان الشريط يبقى لانهائي (بنبدأ دايمًا من النسخة اللي في النص)
const LOOP = [0, 1, 2].flatMap((copy) =>
  ITEMS.map((item, i) => ({ ...item, copy, i, key: `${copy}-${i}` }))
);

/* ==============================
   SMALL PIECES
================================ */

const Stars = () => (
  <div className="flex items-center gap-0.5" aria-label="5 من 5 نجوم">
    {[0, 1, 2, 3, 4].map((i) => (
      <Star key={i} size={16} fill={C.gold} strokeWidth={0} aria-hidden="true" />
    ))}
    <span className="mr-1.5 text-xs font-black" style={{ color: C.purple }}>
      5.0
    </span>
  </div>
);

const Tag = ({ icon: Icon, label, color }) => (
  <span
    className="inline-flex items-center gap-1.5 rounded-full py-1.5 pe-3 ps-1.5 text-[11px] font-extrabold sm:text-xs"
    style={{ backgroundColor: `${color}14`, color: C.text }}
  >
    <span
      className="grid h-5 w-5 place-items-center rounded-full"
      style={{ backgroundColor: `${color}26`, color }}
    >
      <Icon size={12} strokeWidth={2.6} />
    </span>
    {label}
  </span>
);

/* ==============================
   REVIEW CARD
================================ */

const ReviewCard = ({ review }) => (
  <motion.article
    whileHover={{
      y: -4,
      boxShadow: "0 18px 38px -20px rgba(45,20,105,0.3)",
    }}
    transition={{ duration: 0.25, ease: EASE }}
    className="relative flex h-full w-full flex-col overflow-hidden rounded-[22px] border bg-white px-6 pb-6 pt-7 shadow-[0_10px_30px_-22px_rgba(45,20,105,0.3)]"
    style={{ borderColor: C.border }}
  >
    {/* شريط لون أعلى الكارت */}
    <span
      aria-hidden="true"
      className="absolute inset-x-8 top-0 h-1 rounded-b-full"
      style={{ backgroundColor: review.accent }}
    />

    {/* أعلى: تقييم + علامة اقتباس */}
    <div className="flex items-center justify-between gap-3">
      <Stars />
      <span
        className="grid h-10 w-10 shrink-0 place-items-center rounded-xl"
        style={{ backgroundColor: `${review.accent}1A`, color: review.accent }}
      >
        <Quote size={20} fill="currentColor" strokeWidth={0} />
      </span>
    </div>

    {/* النص */}
    <p className="mt-4 flex-1 text-[14px] font-semibold leading-[2.05]" style={{ color: C.text }}>
      {review.text}
    </p>

    {/* وسوم النتيجة */}
    <div className="mt-4 flex flex-wrap gap-2">
      {review.tags.map((t) => (
        <Tag key={t.label} {...t} />
      ))}
    </div>

    {/* ولي الأمر */}
    <div
      className="mt-5 flex items-center gap-3 border-t border-dashed pt-5"
      style={{ borderColor: "#DCD0F2" }}
    >
      <span
        className="grid h-[54px] w-[54px] shrink-0 place-items-center rounded-full text-xl font-black text-white shadow-[0_8px_16px_-8px_rgba(45,20,105,0.55)] ring-4 ring-white"
        style={{
          background: `linear-gradient(135deg, ${review.avatar[0]}, ${review.avatar[1]})`,
        }}
      >
        {review.letter}
      </span>

      <div className="min-w-0">
        <h4 className="text-[15px] font-black leading-[1.6]" style={{ color: C.purple }}>
          {review.name}
        </h4>
        <p
          className="mt-0.5 flex items-center gap-1.5 text-xs font-bold"
          style={{ color: C.muted }}
        >
          <UserRound size={13} strokeWidth={2.4} style={{ color: review.accent }} />
          {review.role}
        </p>
      </div>
    </div>
  </motion.article>
);

/* ==============================
   CTA CARD
================================ */

const CTA_POINTS = [
  { icon: CalendarCheck, label: "حصة تجريبية", color: "#F5B82E" },
  { icon: Users, label: "حصص فردية (برايفت)", color: "#8FD3FF" },
  { icon: Wallet, label: "تقسيط شهري متاح", color: "#7CE3AC" },
];

const CtaCard = ({ duplicate, onRegister }) => (
  <motion.article
    whileHover={{
      y: -4,
      boxShadow: "0 20px 40px -20px rgba(45,20,105,0.55)",
    }}
    transition={{ duration: 0.25, ease: EASE }}
    className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[22px] px-6 py-8 text-center"
    style={{ background: "linear-gradient(150deg, #3A1D86 0%, #2D1469 55%, #231054 100%)" }}
  >
    {/* زخرفة ثابتة */}
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -left-12 -top-12 h-36 w-36 rounded-full border border-white/10"
    />
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-14 -right-10 h-40 w-40 rounded-full bg-[#F5B82E]/15 blur-2xl"
    />

    <span className="relative grid h-14 w-14 place-items-center rounded-2xl bg-[#F5B82E] text-[#2D1469] shadow-[0_10px_22px_-10px_rgba(245,184,46,0.8)]">
      <Star size={28} fill="currentColor" strokeWidth={0} />
    </span>

    <p className="relative mt-5 text-[15px] font-extrabold leading-[2] text-white">
      انضم لعائلة عهد أكاديمي وخلّي تجربة طفلك هي الجاية.
    </p>

    <ul className="relative mt-4 flex flex-col gap-2">
      {CTA_POINTS.map(({ icon: Icon, label, color }) => (
        <li
          key={label}
          className="flex items-center gap-2 text-xs font-bold text-white/85"
        >
          <span
            className="grid h-6 w-6 place-items-center rounded-lg"
            style={{ backgroundColor: `${color}26`, color }}
          >
            <Icon size={14} strokeWidth={2.4} />
          </span>
          {label}
        </li>
      ))}
    </ul>

    <button
      type="button"
      onClick={onRegister}
      tabIndex={duplicate ? -1 : undefined}
      className="relative mt-6 inline-flex h-12 items-center justify-center rounded-full px-8 text-base font-black shadow-[0_12px_24px_-12px_rgba(245,184,46,0.9)] transition duration-300 hover:-translate-y-0.5 hover:brightness-105"
      style={{ backgroundColor: C.gold, color: C.purple }}
    >
      احجز دلوقتي
    </button>
  </motion.article>
);

/* ==============================
   ARROWS (على الجوانب)
================================ */

const ArrowButton = ({ onClick, label, side, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className={`absolute top-1/2 z-20 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full text-[#F5B82E] shadow-[0_10px_22px_-10px_rgba(45,20,105,0.8)] ring-4 ring-[#F7F3FE] transition duration-300 hover:scale-105 hover:brightness-125 active:scale-95 lg:h-12 lg:w-12 ${
      side === "right" ? "-right-2.5 lg:-right-16" : "-left-2.5 lg:-left-16"
    }`}
    style={{ background: "linear-gradient(135deg, #3A1D86 0%, #2D1469 100%)" }}
  >
    {children}
  </button>
);

/* ==============================
   MAIN COMPONENT
================================ */

const Testimonials = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const state = useRef({ hover: false, visible: false, lastInteract: 0 });

  /* تأثير خفيف: الكروت اللي بعيدة عن النص بتبهت وتصغر شوية */
  const applyEffects = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const box = el.getBoundingClientRect();
    const cx = box.left + box.width / 2;

    itemRefs.current.forEach((node) => {
      if (!node) return;
      const r = node.getBoundingClientRect();
      const d = Math.abs(r.left + r.width / 2 - cx) / (r.width + GAP);
      const opacity = Math.max(1 - 0.14 * d, 0.6);
      const scale = Math.max(1 - 0.03 * d, 0.95);
      node.style.opacity = opacity.toFixed(3);
      node.style.transform = `scale(${scale.toFixed(3)})`;
    });
  }, []);

  /* أقرب كارت لنص الشريط */
  const getCurrentIndex = () => {
    const el = trackRef.current;
    if (!el) return 0;
    const box = el.getBoundingClientRect();
    const cx = box.left + box.width / 2;
    let best = 0;
    let bestDist = Infinity;
    itemRefs.current.forEach((node, i) => {
      if (!node) return;
      const r = node.getBoundingClientRect();
      const dist = Math.abs(r.left + r.width / 2 - cx);
      if (dist < bestDist) {
        bestDist = dist;
        best = i;
      }
    });
    return best;
  };

  /* يوصّل الكارت المطلوب لنص الشريط (شغال في RTL و LTR بدون حسابات اتجاه) */
  const scrollToIndex = (index, behavior = "smooth") => {
    const el = trackRef.current;
    const node = itemRefs.current[index];
    if (!el || !node) return;
    const box = el.getBoundingClientRect();
    const r = node.getBoundingClientRect();
    const delta = r.left + r.width / 2 - (box.left + box.width / 2);
    el.scrollTo({ left: el.scrollLeft + delta, behavior });
  };

  const goNext = (manual = false) => {
    if (manual) state.current.lastInteract = Date.now();
    scrollToIndex(getCurrentIndex() + 1);
  };

  const goPrev = (manual = false) => {
    if (manual) state.current.lastInteract = Date.now();
    scrollToIndex(getCurrentIndex() - 1);
  };

  /* اللانهائي: لما السكرول يستقر في النسخة الأولى أو الثالثة، نرجّعه فجأة
     (من غير ما حد يحس) لنفس الكارت في النسخة اللي في النص */
  const normalizeLoop = () => {
    const i = getCurrentIndex();
    if (i < N) scrollToIndex(i + N, "auto");
    else if (i >= 2 * N) scrollToIndex(i - N, "auto");
  };

  /* نبدأ من النص: أول كارت في النسخة الوسطى */
  useLayoutEffect(() => {
    scrollToIndex(N, "auto");
    applyEffects();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  /* تحديث التأثيرات مع السكرول وتغيير الحجم */
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    let ticking = false;
    let idleTimer;

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(() => {
          applyEffects();
          ticking = false;
        });
      }
      clearTimeout(idleTimer);
      idleTimer = setTimeout(normalizeLoop, 160); // السكرول استقر
    };

    const onResize = () => {
      scrollToIndex(getCurrentIndex(), "auto");
      applyEffects();
    };

    applyEffects();
    el.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    return () => {
      clearTimeout(idleTimer);
      el.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [applyEffects]);

  /* نعرف لو القسم ظاهر على الشاشة (عشان السكرول التلقائي ما يشتغلش وهو بعيد) */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) {
      state.current.visible = true;
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        state.current.visible = entry.isIntersecting;
      },
      { threshold: 0.35 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  /* سكرول تلقائي كل 3 ثواني */
  useEffect(() => {
    const reduce =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    const id = setInterval(() => {
      const s = state.current;
      if (!s.visible || s.hover || document.hidden) return;
      if (Date.now() - s.lastInteract < AUTO_DELAY) return; // المستخدم لسه لامس الشريط
      scrollToIndex(getCurrentIndex() + 1);
    }, AUTO_DELAY);

    return () => clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const markInteract = () => {
    state.current.lastInteract = Date.now();
  };

  return (
    <>
    <section
      id="testimonials"
      ref={sectionRef}
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="w-full scroll-mt-20 overflow-hidden bg-[#F7F3FE] px-3 py-12 sm:px-7 sm:py-16 lg:py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');

        /* الموبايل والتابلت: كارت واحد — الديسكتوب (1100px+): 3 كروت بالظبط */
        .tm-wrap {
          --gap: ${GAP}px;
          --n: 1;
          --view: min(calc(100vw - 24px), 440px);
        }
        @media (min-width: 1100px) {
          .tm-wrap {
            --n: 3;
            --view: min(calc(100vw - 190px), 1120px);
          }
        }
        .tm-track {
          --card: calc((var(--view) - (var(--n) - 1) * var(--gap)) / var(--n));
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior-x: contain;
        }
        .tm-track::-webkit-scrollbar { display: none; }
      `}</style>

      <div className="mx-auto max-w-[1100px]">
        {/* العنوان */}
        <div className="mb-6 text-center sm:mb-9">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl bg-[#F5B82E]/15"
            style={{ color: C.goldText }}
          >
            <MessagesSquare size={24} strokeWidth={2.2} />
          </motion.span>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.goldText }}
            className="block text-xs font-extrabold sm:text-sm"
          >
            تجارب حقيقية.. تغيير حقيقي
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ color: C.purple }}
            className="mt-2 text-[26px] font-black leading-[1.8] sm:text-3xl lg:text-4xl"
          >
            أولياء الأمور يقولون عنا
          </motion.h2>
        </div>
      </div>

      {/* الشريط */}
      <div
        className="tm-wrap relative mx-auto"
        style={{ width: "var(--view)" }}
        onMouseEnter={() => (state.current.hover = true)}
        onMouseLeave={() => (state.current.hover = false)}
        onFocusCapture={() => (state.current.hover = true)}
        onBlurCapture={() => (state.current.hover = false)}
      >
        {/* السابق (يمين) / التالي (شمال) */}
        <ArrowButton side="right" onClick={() => goPrev(true)} label="السابق">
          <ChevronRight size={22} strokeWidth={2.6} />
        </ArrowButton>
        <ArrowButton side="left" onClick={() => goNext(true)} label="التالي">
          <ChevronLeft size={22} strokeWidth={2.6} />
        </ArrowButton>

        <div
          ref={trackRef}
          onTouchStart={markInteract}
          onWheel={markInteract}
          onPointerDown={markInteract}
          tabIndex={0}
          aria-label="آراء أولياء الأمور"
          className="tm-track relative flex snap-x snap-mandatory overflow-x-auto py-8 outline-none"
          style={{
            gap: GAP,
            paddingInline: "calc(50% - var(--card) / 2)",
          }}
        >
          {LOOP.map((item, idx) => (
            <div
              key={item.key}
              ref={(node) => (itemRefs.current[idx] = node)}
              aria-hidden={item.copy !== 1 ? true : undefined}
              className="flex shrink-0 snap-center will-change-transform"
              style={{ width: "var(--card)" }}
            >
              {item.cta ? (
                <CtaCard
                  duplicate={item.copy !== 1}
                  onRegister={() => setIsRegistrationOpen(true)}
                />
              ) : (
                <ReviewCard review={item} />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>

    <AnimatePresence>
      {isRegistrationOpen && (
        <RegistrationModal onClose={() => setIsRegistrationOpen(false)} />
      )}
    </AnimatePresence>
    </>
  );
};

export default Testimonials;