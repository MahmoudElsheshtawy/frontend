import React, { useCallback, useEffect, useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";
const AUTO_DELAY = 5000; // سكرول تلقائي كل 5 ثواني
const GAP = 20; // المسافة بين الكروت (px)

const C = {
  purple: "#2D1469",
  gold: "#F5B82E",
  goldText: "#E3A008",
  text: "#3B3552",
  muted: "#77718B",
  border: "#EFEAF8",
};

const REVIEWS = [
  {
    name: "أ/ سارة",
    role: "والدة طالب (10 سنوات)",
    letter: "س",
    text: "أكثر حاجة أعجبتني الربط بين البرمجة وقصص الأنبياء، ابني بقى متحمس للبرمجة وفي نفس الوقت بيتعلّم قيم عظيمة.",
  },
  {
    name: "أ/ أحمد",
    role: "والد طالب (12 سنة)",
    letter: "أ",
    text: "ابني تطور جدًا في التركيز والتفكير المنطقي، وبقى عنده ثقة أكبر في نفسه وبيحب يعرض مشاريعه.",
  },
  {
    name: "أ/ مريم",
    role: "والدة طالب (9 سنوات)",
    letter: "م",
    text: "التقارير الشهرية بتفيدني جدًا، بتوضّح نقاط قوة ابني والتحديات اللي محتاج نشتغل عليها وخطة الشهر الجاي.",
  },
  {
    name: "أ/ خالد",
    role: "والد طالب (11 سنة)",
    letter: "خ",
    text: "المدربون محترفين جدًا، وبيعرفوا يتعاملوا مع شخصية كل طفل بطريقة تربوية مميزة ومناسبة لعمره.",
  },
  {
    name: "أ/ هبة",
    role: "والدة طالبة (11 سنة)",
    letter: "ه",
    text: "ابنتي اتعلمت البرمجة وبنت مشاريع مبدعة، وكمان بقت أكثر صبرًا ومسؤولية بعد الأنشطة المرتبطة بالقصص.",
  },
];

// آخر عنصر في الشريط = كارت الدعوة
const ITEMS = [...REVIEWS, { cta: true }];
const N = ITEMS.length;

// 3 نسخ ورا بعض عشان الشريط يبقى لانهائي (بنبدأ دايمًا من النسخة اللي في النص)
const LOOP = [0, 1, 2].flatMap((copy) =>
  ITEMS.map((item, i) => ({ ...item, copy, i, key: `${copy}-${i}` }))
);

const Stars = () => (
  <div className="flex gap-1" aria-label="5 من 5 نجوم">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill={C.gold} aria-hidden="true">
        <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z" />
      </svg>
    ))}
  </div>
);

const ReviewCard = ({ review }) => (
  <motion.article
    whileHover={{
      y: -4,
      boxShadow: "0 18px 38px -20px rgba(45,20,105,0.28)",
    }}
    transition={{ duration: 0.25, ease: EASE }}
    className="flex h-full w-full flex-col rounded-[22px] border bg-white p-7 shadow-[0_10px_30px_-22px_rgba(45,20,105,0.25)]"
    style={{ borderColor: C.border }}
  >
    <Stars />

    <p
      className="mt-5 flex-1 text-[14px] font-medium leading-[2.1]"
      style={{ color: C.text }}
    >
      {review.text}
    </p>

    <div
      className="mt-5 flex items-center gap-3 border-t pt-5"
      style={{ borderColor: C.border }}
    >
      <span
        className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full text-xl font-black text-white"
        style={{ backgroundColor: C.purple }}
      >
        {review.letter}
      </span>

      <div>
        <h4 className="text-sm font-extrabold" style={{ color: C.purple }}>
          {review.name}
        </h4>
        <p className="mt-0.5 text-xs font-medium" style={{ color: C.muted }}>
          {review.role}
        </p>
      </div>
    </div>
  </motion.article>
);

const CtaCard = ({ duplicate }) => (
  <motion.article
    whileHover={{
      y: -4,
      boxShadow: "0 20px 40px -20px rgba(45,20,105,0.5)",
    }}
    transition={{ duration: 0.25, ease: EASE }}
    className="flex h-full w-full flex-col items-center justify-center rounded-[22px] px-7 py-8 text-center"
    style={{ backgroundColor: C.purple }}
  >
    <span className="text-4xl leading-none" aria-hidden="true">
      ⭐
    </span>

    <p className="mt-5 text-[15px] font-bold leading-[2] text-white">
      انضم لعائلة عهد أكاديمي وخلّي تجربة طفلك هي الجاية.
    </p>

    <Link
      to="/register"
      tabIndex={duplicate ? -1 : undefined}
      className="mt-6 inline-flex h-12 items-center justify-center rounded-full px-8 text-base font-black transition duration-300 hover:brightness-105"
      style={{ backgroundColor: C.gold, color: C.purple }}
    >
      احجز دلوقتي
    </Link>
  </motion.article>
);

const ArrowButton = ({ onClick, label, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="hidden h-11 w-11 items-center justify-center rounded-full border bg-white text-[#2D1469] shadow-[0_8px_20px_-14px_rgba(45,20,105,0.45)] transition duration-300 hover:-translate-y-0.5 hover:bg-[#2D1469] hover:text-white md:flex"
    style={{ borderColor: C.border }}
  >
    {children}
  </button>
);

const Testimonials = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const itemRefs = useRef([]);
  const state = useRef({ hover: false, visible: false, lastInteract: 0 });

  /* تأثير الاختفاء التدريجي: كل كارت كل ما بعد عن النص بيصغر ويبهت ناحية الفراغ */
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
      const scale = Math.max(1 - 0.02 * d, 0.96);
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

  /* سكرول تلقائي كل 5 ثواني */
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
    <section
      id="testimonials"
      ref={sectionRef}
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="w-full scroll-mt-20 overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');

        .tm-track {
          --card: 82vw;
          scrollbar-width: none;
          -ms-overflow-style: none;
          overscroll-behavior-x: contain;
        }
        .tm-track::-webkit-scrollbar { display: none; }
        @media (min-width: 640px) {
          .tm-track {
            --card: 340px;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1100px] px-5 sm:px-7">
        {/* Title */}
        <div className="mb-8 text-center sm:mb-10">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.goldText }}
            className="text-xs font-extrabold sm:text-sm"
          >
            تجارب حقيقية.. تغيير حقيقي
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ color: C.purple }}
            className="mt-2 text-2xl font-black sm:text-3xl lg:text-4xl"
          >
            أولياء الأمور يقولون عنا
          </motion.h2>
        </div>
      </div>

      {/* أسهم التنقل: فوق على اليمين (بتختفي في الهاتف) */}
      <div className="mx-auto mb-1 hidden max-w-[1100px] px-5 sm:px-7 md:flex md:justify-start md:gap-3">
        <ArrowButton onClick={() => goPrev(true)} label="السابق">
          <ChevronRight size={20} strokeWidth={2.4} />
        </ArrowButton>
        <ArrowButton onClick={() => goNext(true)} label="التالي">
          <ChevronLeft size={20} strokeWidth={2.4} />
        </ArrowButton>
      </div>

      {/* الشريط العرضي */}
      <div
        className="relative mx-auto max-w-[1180px]"
        onMouseEnter={() => (state.current.hover = true)}
        onMouseLeave={() => (state.current.hover = false)}
        onFocusCapture={() => (state.current.hover = true)}
        onBlurCapture={() => (state.current.hover = false)}
      >
        {/* ظل بنفسجي خفيف على الجانبين */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[#2D1469]/10 to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[#2D1469]/10 to-transparent sm:w-24"
        />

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
                <CtaCard duplicate={item.copy !== 1} />
              ) : (
                <ReviewCard review={item} />
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;