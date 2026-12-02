import React, { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronsLeft, ChevronRight, Star, Palette, BarChart3, Gamepad2 } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- نفس لوحة ألوان باقي الصفحة ---------- */
const C = {
  purple: "#2D1469",
  purpleLight: "#4B2D8F",
  gold: "#E3A008",
  goldBright: "#F6BC3B",
  dots: "#D9A31C",
  text: "#6B6880",
  textOnDark: "#D4CFE6",
  line: "#7155B6",
};
const FONT = "'Cairo', system-ui, sans-serif";

/* =====================================================
   اللوجوهات
   ===================================================== */
const PythonLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    {/* الثعبان الأزرق */}
    <path
      fill="#3776AB"
      d="M14.25.18l.9.2.73.26.59.3.45.32.34.34.25.34.16.33.1.3.04.26.02.2-.01.13V8.5l-.05.63-.13.55-.21.46-.26.38-.3.31-.33.25-.35.19-.35.14-.33.1-.3.07-.26.04-.21.02H8.77l-.69.05-.59.14-.5.22-.41.27-.33.32-.27.35-.2.36-.15.37-.1.35-.07.32-.04.27-.02.21v3.06H3.17l-.21-.03-.28-.07-.32-.12-.35-.18-.36-.26-.36-.36-.35-.46-.32-.59-.28-.73-.21-.88-.14-1.05-.05-1.23.06-1.22.16-1.04.24-.87.32-.71.36-.57.4-.44.42-.33.42-.24.4-.16.36-.1.32-.05.24-.01h.16l.06.01h8.16v-.83H6.18l-.01-2.75-.02-.37.05-.34.11-.31.17-.28.25-.26.31-.23.38-.2.44-.18.51-.15.58-.12.64-.1.71-.06.77-.04.84-.02 1.27.05zm-6.3 1.98l-.23.33-.08.41.08.41.23.34.33.22.41.09.41-.09.33-.22.23-.34.08-.41-.08-.41-.23-.33-.33-.22-.41-.09-.41.09z"
    />
    {/* الثعبان الأصفر */}
    <path
      fill="#FFD43B"
      d="M21.04 6.11l.28.06.32.12.35.18.36.27.36.35.35.47.32.59.28.73.21.88.14 1.04.05 1.23-.06 1.23-.16 1.04-.24.86-.32.71-.36.57-.4.45-.42.33-.42.24-.4.16-.36.09-.32.05-.24.02-.16-.01h-8.22v.82h5.84l.01 2.76.02.36-.05.34-.11.31-.17.29-.25.25-.31.24-.38.2-.44.17-.51.15-.58.13-.64.09-.71.07-.77.04-.84.01-1.27-.04-1.07-.14-.9-.2-.73-.25-.59-.3-.45-.33-.34-.34-.25-.34-.16-.33-.1-.3-.04-.25-.02-.2.01-.13v-5.34l.05-.64.13-.54.21-.46.26-.38.3-.32.33-.24.35-.2.35-.14.33-.1.3-.06.26-.04.21-.02.13-.01h5.84l.69-.05.59-.14.5-.21.41-.28.33-.32.27-.35.2-.36.15-.36.1-.35.07-.32.04-.28.02-.21V6.07h2.09l.14.01zm-6.47 14.25l-.23.33-.08.41.08.41.23.33.33.23.41.08.41-.08.33-.23.23-.33.08-.41-.08-.41-.23-.33-.33-.23-.41-.08-.41.08z"
    />
  </svg>
);

/* قطة سكراتش: صورتك الأصلية */
const ScratchCat = ({ className = "" }) => (
  <img
    src={assets.scratchtt}
    alt="Scratch"
    draggable={false}
    className={`object-contain ${className}`}
  />
);

const Html5Logo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    {/* الدرع */}
    <path fill="#E34F26" d="M1.5 0h21l-1.91 21.563L11.977 24l-8.564-2.438L1.5 0z" />
    <path fill="#EF652A" d="M12 22.1l6.94-1.92L20.4 1.9H12z" />
    {/* رقم 5 */}
    <path
      fill="#fff"
      d="M8.531 9.75l-.232-2.718 10.059.003.23-2.622L5.412 4.41l.698 8.01h9.126l-.326 3.426-2.91.804-2.955-.81-.188-2.11H6.248l.33 4.171L12 19.351l5.379-1.443.744-8.157H8.531z"
    />
  </svg>
);

const FlutterLogo = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden>
    <path
      fill="#47C5FB"
      d="M14.314 0L2.3 12 6 15.7 21.684.013h-7.357zm.014 11.072L7.857 17.53l6.47 6.47H21.7l-6.46-6.468 6.46-6.46h-7.372z"
    />
    {/* الظل الغامق عند الطية */}
    <path fill="#00569E" d="M7.857 17.53l3.74 3.74 2.73-2.72z" />
  </svg>
);

/* =====================================================
   بيانات المسارات (من اليمين لليسار)
   ===================================================== */
const TRACKS = [
  { key: "art", title: "الفن الرقمي", sub: "Digital Art", bg: "#FCE9EF", icon: <Palette className="h-6 w-6 xl:h-8 xl:w-8" style={{ color: "#E0558A" }} strokeWidth={2} /> },
  { key: "data", title: "تحليل البيانات", sub: "Data Analysis", bg: "#E4F6EA", icon: <BarChart3 className="h-6 w-6 xl:h-8 xl:w-8" style={{ color: "#2FA866" }} strokeWidth={2} /> },
  { key: "games", title: "تطوير الألعاب", sub: "Game Development", bg: "#EAE3FB", icon: <Gamepad2 className="h-6 w-6 xl:h-8 xl:w-8" style={{ color: "#6A4BC4" }} strokeWidth={2} /> },
  { key: "mobile", title: "تطوير التطبيقات", sub: "Mobile Development", bg: "#E3F4F3", icon: <FlutterLogo className="h-6 w-6 xl:h-8 xl:w-8" /> },
  { key: "web", title: "تطوير الويب", sub: "Web Development", bg: "#E6EEFC", icon: <Html5Logo className="h-6 w-6 xl:h-8 xl:w-8" /> },
];

/* =====================================================
   مراحل الرحلة
   ===================================================== */
const NumberDot = ({ n, className = "" }) => (
  <span
    style={{ backgroundColor: C.goldBright, color: C.purple }}
    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-black xl:h-8 xl:w-8 xl:text-base ${className}`}
  >
    {n}
  </span>
);

const Tile = ({ name, label, children }) => (
  <div className="flex flex-col items-center gap-2 xl:gap-3">
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25 }}
      className="relative flex h-[104px] w-[104px] items-center justify-center rounded-[22px] bg-gradient-to-b from-[#EFE9FD] to-[#E0D6F7] shadow-[0_10px_24px_-10px_rgba(75,45,143,0.45)] sm:h-[120px] sm:w-[120px] xl:h-[138px] xl:w-[138px] xl:rounded-[28px]"
    >
      <div className="flex h-[84px] w-[84px] flex-col items-center justify-center gap-0.5 rounded-[18px] bg-gradient-to-b from-[#4A2A9C] to-[#25105F] shadow-[inset_0_-6px_14px_rgba(0,0,0,0.25)] sm:h-[96px] sm:w-[96px] xl:h-[116px] xl:w-[116px] xl:gap-1 xl:rounded-[22px]">
        {children}
        <span dir="ltr" className="text-[11px] font-extrabold text-white sm:text-xs xl:text-[18px]">
          {name}
        </span>
      </div>
    </motion.div>
    <span style={{ color: C.purple }} className="text-base font-extrabold xl:text-xl">
      {label}
    </span>
  </div>
);

const StageOne = ({ className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, ease: EASE }}
    className={`relative flex flex-col items-center rounded-3xl bg-white px-4 pb-5 pt-5 shadow-[0_14px_34px_-18px_rgba(75,45,143,0.35)] xl:rounded-[28px] xl:px-0 xl:pt-[22px] ${className}`}
  >
    {/* علامة النجمة: الشكل بس هو اللي بيتدوّر، والنجمة متثبتة في نص الحاوية */}
    <span
      aria-hidden
      className="absolute -right-3 top-3 h-11 w-11 xl:-right-[22px] xl:top-[10px] xl:h-[62px] xl:w-[62px]"
    >
      <span
        style={{ backgroundColor: C.goldBright, transform: "rotate(45deg)" }}
        className="absolute inset-0 rounded-[14px] xl:rounded-[18px]"
      />
      <Star
        className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 xl:h-5 xl:w-5"
        fill="currentColor"
        style={{ color: C.purple }}
        strokeWidth={0}
      />
    </span>

    {/* شارة المرحلة */}
    <span
      style={{ backgroundColor: C.purple }}
      className="inline-flex items-center gap-3 rounded-full px-4 py-2 text-base font-extrabold text-white xl:px-5 xl:py-[14px] xl:text-lg"
    >
      <NumberDot n="1" />
      مرحلة التأسيس
    </span>

    {/* سكراتش ← بايثون */}
    <div className="mt-4 flex items-start gap-3 xl:mt-[18px] xl:gap-[30px]">
      <div className="relative">
        <ChevronRight
          aria-hidden
          className="absolute -right-3 top-[44px] z-10 h-5 w-5 xl:-right-4 xl:top-[54px] xl:h-6 xl:w-6"
          style={{ color: C.goldBright }}
          strokeWidth={3.2}
        />
        <Tile label="سكراتش">
          <ScratchCat className="h-10 w-10 sm:h-11 sm:w-11 xl:h-[70px] xl:w-[70px]" />
        </Tile>
      </div>

      <ChevronsLeft
        aria-hidden
        className="mt-[40px] h-5 w-5 shrink-0 sm:mt-[48px] xl:mt-[58px] xl:h-6 xl:w-6"
        style={{ color: C.goldBright }}
        strokeWidth={3}
      />

      <Tile name="Python" label="بايثون">
        <PythonLogo className="h-8 w-8 sm:h-9 sm:w-9 xl:h-[56px] xl:w-[56px]" />
      </Tile>
    </div>
  </motion.div>
);

const StageTwo = ({ className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, delay: 0.15, ease: EASE }}
    style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.purpleLight})` }}
    className={`flex flex-col items-center justify-center rounded-3xl px-5 py-6 text-center shadow-[0_18px_36px_-18px_rgba(45,20,105,0.6)] xl:rounded-[28px] xl:px-7 xl:py-0 ${className}`}
  >
    <span className="inline-flex items-center gap-3 rounded-full bg-white/10 px-4 py-2 text-base font-extrabold text-white xl:px-5 xl:py-[12px] xl:text-lg">
      <NumberDot n="2" />
      مرحلة التخصص
    </span>
    <p
      style={{ color: C.textOnDark }}
      className="mt-3 max-w-xs text-[13px] font-semibold leading-[1.9] xl:mt-3 xl:max-w-none xl:text-[15px] xl:leading-[1.7]"
    >
      بعد إتقان الأساسيات، يختار الطالب المسار الي يناسب ميوله واهتماماته.
    </p>
  </motion.div>
);

/* =====================================================
   كارت المسار
   ===================================================== */
const TrackCard = ({ title, sub, bg, icon, index, className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    whileHover={{ y: -4 }}
    transition={{ duration: 0.5, delay: 0.5 + index * 0.08, ease: EASE }}
    style={{ backgroundColor: bg }}
    className={`flex flex-col items-start gap-2.5 rounded-2xl p-3.5 xl:h-[111px] xl:flex-row xl:items-center xl:gap-[14px] xl:px-[22px] xl:py-0 ${className}`}
  >
    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white shadow-sm xl:h-[70px] xl:w-[70px] xl:rounded-2xl">
      {icon}
    </span>
    <div className="min-w-0">
      <h3 style={{ color: C.purple }} className="text-[15px] font-extrabold leading-[1.5] xl:text-lg">
        {title}
      </h3>
      <p dir="ltr" className="text-start text-xs font-medium text-[#6B6880] xl:text-[13px]" style={{ textAlign: "right" }}>
        {sub}
      </p>
    </div>
  </motion.div>
);

/* =====================================================
   نسخة الشاشات الكبيرة: لوحة 1440×555 بتتصغّر تلقائياً
   ===================================================== */
const W = 1440;
const H = 555;

const LINES = [
  "M744,236 C900,262 1150,300 1244,376", // الفن الرقمي
  "M729,238 C800,292 930,320 967,376", // تحليل البيانات
  "M719,238 C732,300 706,342 691,376", // تطوير الألعاب
  "M712,238 C620,272 470,312 416,376", // تطوير التطبيقات
  "M697,236 C450,262 250,305 143,376", // تطوير الويب
];

const DesktopCanvas = () => {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w) setScale(Math.min(1, w / W));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="relative mx-auto hidden w-full max-w-[1440px] xl:block"
      style={{ height: H * scale }}
    >
      <div
        className="absolute right-0 top-0 overflow-hidden rounded-[48px] border border-[#E8E1F8]"
        style={{
          width: W,
          height: H,
          transform: `scale(${scale})`,
          transformOrigin: "top right",
          background: "linear-gradient(180deg, #F3EFFC 0%, #EBE4F9 100%)",
        }}
      >
        {/* الخطوط المنحنية */}
        <svg className="absolute inset-0" width={W} height={H} viewBox={`0 0 ${W} ${H}`} fill="none" aria-hidden>
          {LINES.map((d, i) => (
            <motion.path
              key={d}
              d={d}
              stroke={C.line}
              strokeWidth="5"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1.1, delay: 0.35 + i * 0.08, ease: EASE }}
            />
          ))}
        </svg>

        {/* نقط الوصل الذهبية */}
        {[
          { l: 930, t: 143, r: 5 },
          { l: 951, t: 137, r: 5.5 },
          { l: 972, t: 131, r: 6 },
        ].map((d, i) => (
          <motion.span
            key={i}
            aria-hidden
            initial={{ opacity: 0, scale: 0 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.5 + i * 0.12 }}
            className="absolute rounded-full"
            style={{ left: d.l, top: d.t, width: d.r * 2, height: d.r * 2, backgroundColor: C.dots }}
          />
        ))}

        <StageTwo className="xl:absolute xl:left-[501px] xl:top-[44px] xl:h-[165px] xl:w-[400px]" />
        <StageOne className="xl:absolute xl:right-[26px] xl:top-[29px] xl:h-[304px] xl:w-[428px]" />

        <div className="absolute left-[11px] right-[54px] top-[416px] grid grid-cols-5 gap-3">
          {TRACKS.map((t, i) => (
            <TrackCard key={t.key} {...t} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

/* =====================================================
   نسخة الموبايل والتابلت: عمود واحد مرتب
   ===================================================== */
const Dots = () => (
  <div aria-hidden className="mx-auto flex flex-col items-center gap-1.5 py-3">
    {[4, 5, 6].map((r) => (
      <span key={r} className="rounded-full" style={{ width: r * 2, height: r * 2, backgroundColor: C.dots }} />
    ))}
  </div>
);

const Fan = () => (
  <>
    <div aria-hidden className="mx-auto my-3 h-8 w-[3px] rounded-full md:hidden" style={{ backgroundColor: C.line }} />
    <svg aria-hidden viewBox="0 0 100 40" preserveAspectRatio="none" className="hidden h-14 w-full md:block" fill="none">
      {[10, 30, 50, 70, 90].map((x) => (
        <motion.path
          key={x}
          d={`M50,0 C50,22 ${x},16 ${x},40`}
          stroke={C.line}
          strokeWidth="3"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: EASE }}
        />
      ))}
    </svg>
  </>
);

const CompactLayout = () => (
  <div className="rounded-[28px] border border-[#E8E1F8] bg-gradient-to-b from-[#F3EFFC] to-[#EBE4F9] p-4 sm:p-6 xl:hidden overflow-hidden">
    <StageOne className="mx-auto w-full max-w-md" />
    <Dots />
    <StageTwo className="mx-auto w-full max-w-md" />
    <Fan />
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {TRACKS.map((t, i) => (
        <TrackCard
          key={t.key}
          {...t}
          index={i}
          className={i === TRACKS.length - 1 ? "col-span-2 sm:col-span-1" : ""}
        />
      ))}
    </div>
  </div>
);

/* =====================================================
   القسم الكامل
   ===================================================== */
const Journey = () => {
  return (
    <section dir="rtl" style={{ fontFamily: FONT }} className="w-full bg-white">
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');`}</style>

      <div className="mx-auto w-full max-w-[1440px] px-5 py-12 sm:px-8 sm:py-16 lg:py-20">
        {/* العنوان */}
        <div className="mx-auto mb-8 flex max-w-3xl flex-col items-center gap-2 text-center sm:mb-12 sm:gap-3">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ color: C.gold }}
            className="text-sm font-extrabold sm:text-base"
          >
            عهد أكاديمي
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
            className="text-3xl font-black leading-[1.6] sm:text-4xl lg:text-5xl"
          >
            <span style={{ color: C.purple }}>رحلة</span>{" "}
            <span style={{ color: C.gold }}>المبرمج الصغير</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            style={{ color: C.text }}
            className="text-[15px] font-semibold leading-[1.9] sm:text-base lg:text-lg"
          >
            مسار متكامل ينمّي مهارات طفلك خطوة بخطوة — من التأسيس، للتخصص، لحد
            التخرّج بمحفظة مشاريع حقيقية.
          </motion.p>
        </div>

        <DesktopCanvas />
        <CompactLayout />
      </div>
    </section>
  );
};

export default Journey;