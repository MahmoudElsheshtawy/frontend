import React, { useLayoutEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ChevronsLeft, Sparkles, Palette, BarChart3, Gamepad2, Rocket } from "lucide-react";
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
   الـ id بيتفصل عن باقي الخصائص وقت العرض عشان الـ key
   ميتبعتش جوه الـ spread
   ===================================================== */
const TRACKS = [
  { id: "art", title: "الفن الرقمي", sub: "Digital Art", bg: "#FCE9EF", icon: <Palette className="h-6 w-6 xl:h-8 xl:w-8" style={{ color: "#E0558A" }} strokeWidth={2} /> },
  { id: "data", title: "تحليل البيانات", sub: "Data Analysis", bg: "#E4F6EA", icon: <BarChart3 className="h-6 w-6 xl:h-8 xl:w-8" style={{ color: "#2FA866" }} strokeWidth={2} /> },
  { id: "games", title: "تطوير الألعاب", sub: "Game Development", bg: "#EAE3FB", icon: <Gamepad2 className="h-6 w-6 xl:h-8 xl:w-8" style={{ color: "#6A4BC4" }} strokeWidth={2} /> },
  { id: "mobile", title: "تطوير التطبيقات", sub: "Mobile Development", bg: "#E3F4F3", icon: <FlutterLogo className="h-6 w-6 xl:h-8 xl:w-8" /> },
  { id: "web", title: "تطوير الويب", sub: "Web Development", bg: "#E6EEFC", icon: <Html5Logo className="h-6 w-6 xl:h-8 xl:w-8" /> },
];

/* =====================================================
   مراحل الرحلة
   ===================================================== */
const NumberDot = ({ n, className = "" }) => (
  <span
    style={{ backgroundColor: C.goldBright, color: C.purple }}
    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-black shadow-sm xl:h-8 xl:w-8 xl:text-base ${className}`}
  >
    {n}
  </span>
);

/* featured: الكارت بيطفو طفو خفيف ومتأخر بحسب floatDelay */
const Tile = ({ name, label, featured = false, floatDelay = 0, children }) => (
  <motion.div
    animate={featured ? { y: [0, -5, 0] } : undefined}
    transition={featured ? { duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: floatDelay } : undefined}
    className="flex flex-col items-center gap-2 xl:gap-2.5"
  >
    <motion.div
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.25, ease: EASE }}
      style={
        featured
          ? { boxShadow: "0 16px 30px -10px rgba(227,160,8,0.5), 0 10px 22px -12px rgba(45,20,105,0.45)" }
          : undefined
      }
      className="relative flex h-[104px] w-[104px] items-center justify-center rounded-[22px] border border-white/80 bg-gradient-to-b from-[#F5F0FF] to-[#E2D8FA] shadow-[0_10px_24px_-10px_rgba(75,45,143,0.45)] sm:h-[118px] sm:w-[118px] xl:h-[132px] xl:w-[132px] xl:rounded-[28px]"
    >
      <div className="flex h-[84px] w-[84px] flex-col items-center justify-center gap-0.5 rounded-[18px] border border-white/15 bg-gradient-to-b from-[#4E2CA3] to-[#230E59] shadow-[inset_0_1px_1px_rgba(255,255,255,0.22),inset_0_-6px_14px_rgba(0,0,0,0.28)] sm:h-[96px] sm:w-[96px] xl:h-[112px] xl:w-[112px] xl:gap-1 xl:rounded-[22px]">
        {children}
        {name && (
          <span
            dir="ltr"
            style={{ color: "#C4C1D0" }}
            className="text-[11px] font-extrabold tracking-wide sm:text-xs xl:text-[17px]"
          >
            {name}
          </span>
        )}
      </div>
    </motion.div>
    {label && (
      <span
        dir="ltr"
        style={{ color: C.purple, backgroundColor: "rgba(246,188,59,0.22)" }}
        className="rounded-full px-3 py-0.5 text-[11px] font-extrabold tracking-wide xl:text-[13px]"
      >
        {label}
      </span>
    )}
  </motion.div>
);

/* نجمة صغيرة بتلمع (لمسة زخرفية) */
const Twinkle = ({ className = "", delay = 0 }) => (
  <motion.span
    aria-hidden
    animate={{ opacity: [0.25, 1, 0.25], scale: [0.8, 1.15, 0.8], rotate: [0, 12, 0] }}
    transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut", delay }}
    className={`pointer-events-none absolute text-[#E3A008] ${className}`}
  >
    <Sparkles className="h-full w-full" strokeWidth={2.2} />
  </motion.span>
);

const StageOne = ({ className = "" }) => (
  <motion.div
    initial={{ opacity: 0, y: 22 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, ease: EASE }}
    className={`relative xl:rounded-[34px] ${className}`}
  >
    {/* هالة ذهبية ناعمة ورا الكارت */}
    <span
      aria-hidden
      className="pointer-events-none absolute -inset-3 -z-10 rounded-[40px] bg-[radial-gradient(circle_at_50%_40%,rgba(246,188,59,0.42),transparent_68%)] blur-xl"
    />

    {/* الإطار: تدرّج ذهبي/بنفسجي بيتحرك ببطء */}
    <motion.div
      animate={{ backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"] }}
      transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      style={{
        backgroundImage: `linear-gradient(120deg, ${C.goldBright}, ${C.purpleLight}, ${C.gold}, ${C.purpleLight}, ${C.goldBright})`,
        backgroundSize: "300% 300%",
      }}
      className="relative rounded-3xl p-[2.5px] shadow-[0_28px_56px_-20px_rgba(227,160,8,0.68),0_18px_38px_-16px_rgba(45,20,105,0.55)] xl:rounded-[32px]"
    >
      {/* شارة المرحلة */}
      <span
        style={{ backgroundColor: C.purple, borderColor: "rgba(246, 188, 59, 0.6)" }}
        className="absolute left-1/2 top-0 z-10 inline-flex -translate-x-1/2 -translate-y-1/2 items-center gap-2.5 whitespace-nowrap rounded-full border px-4 py-2 text-base font-extrabold text-white shadow-[0_12px_24px_-8px_rgba(45,20,105,0.75)] ring-4 ring-white xl:px-5 xl:py-[11px] xl:text-lg"
      >
        <NumberDot n="1" />
        <span>مرحلة التأسيس</span>
        <Sparkles aria-hidden className="h-4 w-4 text-[#F6BC3B]" />
      </span>

      <div
        style={{
          backgroundImage:
            "radial-gradient(circle at 50% 0%, #FFF4D4 0%, #FFFDF7 48%, #F8F4FF 100%)",
        }}
        className="relative flex flex-col items-center overflow-hidden rounded-[21.5px] px-4 pb-5 pt-9 xl:rounded-[29.5px] xl:px-4 xl:pb-6 xl:pt-[48px]"
      >
        {/* نسيج نقط خفيف */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage: "radial-gradient(rgba(113,85,182,0.22) 1px, transparent 1.2px)",
            backgroundSize: "16px 16px",
            maskImage: "linear-gradient(180deg, transparent 0%, #000 55%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 55%, transparent 100%)",
          }}
        />

        {/* دوائر زخرفية */}
        <span
          aria-hidden
          className="pointer-events-none absolute -bottom-10 -left-10 h-32 w-32 rounded-full bg-[#E4DDF6]/75"
        />
        <span
          aria-hidden
          className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#F6BC3B]/30 blur-[1px]"
        />

        {/* نجوم صغيرة بتلمع */}
        <Twinkle className="right-4 top-14 h-4 w-4 xl:right-6 xl:top-[70px] xl:h-5 xl:w-5" delay={0} />
        <Twinkle className="bottom-8 left-5 h-3.5 w-3.5 xl:bottom-10 xl:left-7 xl:h-4 xl:w-4" delay={0.9} />
        <Twinkle className="left-6 top-12 h-3 w-3 xl:left-9 xl:top-[64px] xl:h-3.5 xl:w-3.5" delay={1.6} />

        {/* سكراتش ← بايثون */}
        <div className="relative flex items-start gap-2.5 xl:gap-[26px]">
          <div className="relative">
            <Tile featured>
              <ScratchCat className="h-10 w-10 sm:h-11 sm:w-11 xl:h-[68px] xl:w-[68px]" />
            </Tile>
          </div>

          <div className="flex flex-col items-center pt-[36px] sm:pt-[44px] xl:pt-[52px]">
            <motion.div
              animate={{ x: [-2, 2, -2] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ChevronsLeft
                aria-hidden
                className="h-5 w-5 shrink-0 xl:h-6 xl:w-6"
                style={{ color: C.gold }}
                strokeWidth={3.2}
              />
            </motion.div>
          </div>

          <Tile name="python" featured floatDelay={0.6}>
            <PythonLogo className="h-9 w-9 sm:h-10 sm:w-10 xl:h-[60px] xl:w-[60px]" />
          </Tile>
        </div>
      </div>
    </motion.div>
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
   مرحلة التأسيس يمين (أعلى)، مرحلة التخصص شمال (أنزل بوضوح)
   ===================================================== */
const W = 1440;
const H = 555;

/* مراكز كروت المسارات (من اليمين لليسار) */
const TRACK_XS = [1253, 976, 699, 421, 144];
const LINE_START = { x: 699, y: 275 }; /* تحت مرحلة التخصص (الكارت بيغطي أول الخط) */
const LINE_END_Y = 408; /* قريب من أعلى الكروت (416) */

/* نفس شكل المروحة في التابلت: نزول مستقيم، تعرّج ناعم، وصول رأسي */
const LINES = TRACK_XS.map((x) => {
  const { x: sx, y: sy } = LINE_START;
  const drop = LINE_END_Y - sy;
  const c1 = sy + drop * 0.55;
  const c2 = sy + drop * 0.4;
  return `M${sx},${sy} C${sx},${c1} ${x},${c2} ${x},${LINE_END_Y}`;
});

/* النقط الذهبية بين المرحلتين (من اليمين لليسار) */
const CONNECTOR_DOTS = [
  { cx: 972, cy: 182, r: 6 },
  { cx: 951, cy: 192, r: 5.5 },
  { cx: 930, cy: 202, r: 5 },
];

/* انيميشن تتابع للنقط: كل نقطة تنبض بعد اللي قبلها */
const dotPulse = (i) => ({
  animate: { opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] },
  transition: { duration: 1.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.25 },
});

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

          {/* نقطة صغيرة في نهاية كل خط */}
          {TRACK_XS.map((x, i) => (
            <motion.circle
              key={x}
              cx={x}
              cy={LINE_END_Y}
              r="5"
              fill={C.dots}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, delay: 1.2 + i * 0.08 }}
            />
          ))}
        </svg>

        {/* نقط الوصل الذهبية */}
        {CONNECTOR_DOTS.map((d, i) => (
          <motion.span
            key={i}
            aria-hidden
            {...dotPulse(i)}
            className="absolute rounded-full"
            style={{
              left: d.cx - d.r,
              top: d.cy - d.r,
              width: d.r * 2,
              height: d.r * 2,
              backgroundColor: C.dots,
            }}
          />
        ))}

        {/* مرحلة التأسيس (يمين، أعلى بكتير) */}
        <StageOne className="xl:absolute xl:right-[26px] xl:top-[30px] xl:w-[428px]" />

        {/* مرحلة التخصص (شمال، أنزل بوضوح) */}
        <StageTwo className="xl:absolute xl:left-[501px] xl:top-[120px] xl:h-[165px] xl:w-[400px]" />

        {/* المسارات */}
        <div className="absolute left-[11px] right-[54px] top-[416px] grid grid-cols-5 gap-3">
          {TRACKS.map(({ id, ...track }, i) => (
            <TrackCard key={id} {...track} index={i} />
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
    {[4, 5, 6].map((r, i) => (
      <motion.span
        key={r}
        {...dotPulse(i)}
        className="rounded-full"
        style={{ width: r * 2, height: r * 2, backgroundColor: C.dots }}
      />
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
    <StageOne className="mx-auto mt-5 w-full max-w-md" />
    <Dots />
    <StageTwo className="mx-auto w-full max-w-md" />
    <Fan />
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {TRACKS.map(({ id, ...track }, i) => (
        <TrackCard
          key={id}
          {...track}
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
    <section id="journey" dir="rtl" style={{ fontFamily: FONT }} className="w-full bg-white">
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
            <span style={{ color: C.purple }}>مسار</span>{" "}
            <span style={{ color: C.gold }}>متكامل</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            style={{ color: C.text }}
            className="text-[15px] font-semibold leading-[1.9] sm:text-base lg:text-lg"
          >
            مش بس كورس، هو مسار متكامل بينمي مهارات طفلك خطوة بخطوة من التأسيس
            للاحتراف.
          </motion.p>

          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
            style={{ backgroundColor: "rgba(227,160,8,0.14)", color: C.purple }}
            className="mt-1 inline-flex items-center gap-2 rounded-full px-5 py-2 text-sm font-extrabold sm:text-base"
          >
            <Rocket aria-hidden className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={2.4} />
            الطالب بيبرمج مشاريع عملية بنفسه
          </motion.span>
        </div>

        <DesktopCanvas />
        <CompactLayout />
      </div>
    </section>
  );
};

export default Journey;