import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- لوحة ألوان موحّدة ---------- */
const C = {
  purple: "#2D1469",
  gold: "#E3A008",
  text: "#6B6880",
  textOnDark: "#BDB8D1",
  band: "#2D1469",
  tint: "#E4DDF6",
  bgTop: "#F5F2FD",
};

/* ---------- الخط ---------- */
const FONT = "'Cairo', system-ui, sans-serif";

/* ---------- حركات دخول ---------- */
const container = { hidden: {}, show: { transition: { staggerChildren: 0.1 } } };
const fade = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
};

const goToTracks = () =>
  document
    .getElementById("tracks")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ---------- كارت الصورة ---------- */
const HeroImage = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
    className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-xl"
  >
    <img
      // ⚠️ بدّل heeeroo بصورة الولد واللابتوب
      src={assets.herooooo}
      alt="طفل يتعلم البرمجة على اللابتوب"
      draggable={false}
      className="aspect-[4/3] w-full select-none rounded-3xl object-cover shadow-[0_18px_40px_-18px_rgba(45,20,105,0.35)] sm:aspect-[16/11]"
    />
  </motion.div>
);

/* ---------- القسم الرئيسي (Hero) ---------- */
const HeroSection = () => {
  return (
    <section
      dir="rtl"
      style={{
        fontFamily: FONT,
        background: `linear-gradient(to bottom, ${C.bgTop}, #ffffff)`,
      }}
      className="relative isolate w-full overflow-hidden lg:flex lg:min-h-[70vh] lg:items-center"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;700;800;900&display=swap');`}</style>

      {/* الدايرة الخلفية */}
      <span
        aria-hidden
        style={{ backgroundColor: C.tint }}
        className="pointer-events-none absolute -left-20 -top-24 -z-10 h-[200px] w-[200px] rounded-full sm:-left-24 sm:-top-32 sm:h-[320px] sm:w-[320px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 pb-10 pt-8 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-14">
        {/* ---------- النص (يمين) ---------- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-4 text-start sm:gap-5"
        >
          {/* الشارة */}
          <motion.span
            variants={fade}
            style={{ backgroundColor: C.purple }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white sm:text-sm lg:text-[15px]"
          >
            <span aria-hidden>🚀</span>
            <span>
              بالبرمجة نبني، <span style={{ color: C.gold }}>وبالقيم نلهم</span>
            </span>
          </motion.span>

          {/* العنوان — أصغر عشان ميتداخلش */}
          <motion.h1
            variants={fade}
            style={{ color: C.purple }}
            className="text-[1.8rem] font-black leading-[1.4] sm:text-4xl sm:leading-[1.35] lg:text-[2.9rem] xl:text-[3.2rem]"
          >
            أول أكاديمية
            <br />
            لتعليم الأطفال
            <span className="block" style={{ color: C.gold }}>
              البرمجة والقيم
            </span>
          </motion.h1>

          {/* الوصف */}
          <motion.p
            variants={fade}
            style={{ color: C.text }}
            className="max-w-lg text-[15px] font-bold leading-[1.9] sm:text-base lg:text-lg"
          >
            متابعة فردية أونلاين من 5 لـ 17 سنة — طفلك يتعلّم البرمجة الحقيقية،
            ويكتسب القيم التربوية من خلال قصص الأنبياء والصحابة.
          </motion.p>

          {/* الأزرار */}
          <motion.div
            variants={fade}
            className="mt-1 grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto"
          >
            <Link
              to="/register"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              style={{ backgroundColor: C.purple, borderColor: C.purple }}
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 px-3 text-sm font-bold text-white shadow-md shadow-[#2D1469]/20 transition duration-300 hover:-translate-y-0.5 hover:!bg-[#44208F] sm:px-8 sm:text-base lg:h-14 lg:text-[17px]"
            >
              احجز حصة تجريبية
            </Link>

            <button
              type="button"
              onClick={goToTracks}
              style={{ borderColor: C.purple, color: C.purple }}
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 bg-white px-3 text-sm font-bold transition duration-300 hover:-translate-y-0.5 hover:!bg-[#2D1469] hover:!text-white sm:px-8 sm:text-base lg:h-14 lg:text-[17px]"
            >
              اعرف الكورسات
            </button>
          </motion.div>

          {/* ملاحظة الحصة التجريبية */}
          <motion.p
            variants={fade}
            style={{ color: C.text }}
            className="flex items-center gap-2 text-[13px] font-medium sm:text-sm lg:text-[15px]"
          >
            <span aria-hidden>🎟️</span>
            <span>
              الحصة التجريبية{" "}
              <strong className="font-extrabold" style={{ color: C.purple }}>
                بمبلغ رمزي
              </strong>
            </span>
          </motion.p>
        </motion.div>

        {/* ---------- الصورة (يسار) ---------- */}
        <HeroImage />
      </div>
    </section>
  );
};

/* ---------- أيقونات معبّرة (Filled + تفاصيل) ---------- */
const IconLaptop = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden>
    <rect x="2.5" y="4" width="19" height="13" rx="2" fill={C.gold} />
    <rect x="4.5" y="6" width="15" height="9" rx="1" fill="#2D1469" />
    <path d="M8 9.2l-1.8 1.5L8 12.2M16 9.2l1.8 1.5-1.8 1.8M13 8.6l-2 5" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M1.5 20h21a1 1 0 0 1-1 1h-19a1 1 0 0 1-1-1z" fill={C.gold} opacity="0.75" />
  </svg>
);

const IconReport = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden>
    <rect x="4" y="3" width="16" height="19" rx="2.5" fill={C.gold} />
    <rect x="6.5" y="6" width="11" height="13" rx="1.5" fill="#2D1469" />
    <path d="M9 15.5v-3M12 15.5V9.5M15 15.5v-4.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="9" y="1.8" width="6" height="3" rx="1.2" fill="#fff" />
  </svg>
);

const IconBrain = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden>
    <path
      d="M9.5 2.5A2.75 2.75 0 0 0 6.8 5.2c-1.9.4-2.9 2.4-2 4a3.2 3.2 0 0 0-1 4.9 3.2 3.2 0 0 0 2.4 5.3c.7 1.3 2.4 1.9 3.8 1.2V4.2c0-.9.4-1.5-.5-1.7z"
      fill={C.gold}
    />
    <path
      d="M14.5 2.5a2.75 2.75 0 0 1 2.7 2.7c1.9.4 2.9 2.4 2 4a3.2 3.2 0 0 1 1 4.9 3.2 3.2 0 0 1-2.4 5.3c-.7 1.3-2.4 1.9-3.8 1.2V4.2c0-.9-.4-1.5.5-1.7z"
      fill="#fff"
      opacity="0.92"
    />
    <circle cx="10" cy="9" r="1.1" fill="#2D1469" />
    <circle cx="14" cy="9" r="1.1" fill={C.gold} />
    <path d="M11 12.5h2M11 15h2" stroke="#2D1469" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

const IconHeart = () => (
  <svg viewBox="0 0 24 24" className="h-7 w-7 sm:h-8 sm:w-8" aria-hidden>
    <path
      d="M12 21.5S3.5 16 2 10.8C.9 7 3.2 3.6 6.7 3.6c2.1 0 3.6 1.1 4.3 2.5h2c.7-1.4 2.2-2.5 4.3-2.5 3.5 0 5.8 3.4 4.7 7.2-1.5 5.2-10 10.7-10 10.7z"
      fill={C.gold}
    />
    <path d="M6 12h3l1.5-3 2.5 5L14.5 12H18" stroke="#2D1469" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/* ---------- شريط المميزات ---------- */
const FEATURES = [
  { icon: <IconLaptop />, title: "حصص أونلاين فردية", desc: "طفل واحد مع الانستراكتور، تركيز كامل." },
  { icon: <IconReport />, title: "تقرير شهري لولي الأمر", desc: "متابعة واضحة لتقدّم طفلك أول بأول." },
  { icon: <IconBrain />, title: "بناء مهارات التفكير", desc: "تفكير منطقي وحل مشكلات وإبداع." },
  { icon: <IconHeart />, title: "غرس قيم تربوية", desc: "القيم مع المهارة في كل رحلة تعلّم." },
];

const Features = () => (
  <section dir="rtl" style={{ backgroundColor: C.band, fontFamily: FONT }} className="w-full">
    <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-4 lg:gap-x-10 lg:px-12 lg:py-14">
      {FEATURES.map((f, i) => (
        <motion.div
          key={f.title}
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: i * 0.08, ease: EASE }}
          className="flex flex-col items-start gap-3"
        >
          <span
            aria-hidden
            className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 sm:h-14 sm:w-14"
          >
            {f.icon}
          </span>
          <h3 className="text-[15px] font-extrabold leading-snug text-white sm:text-lg">
            {f.title}
          </h3>
          <p
            style={{ color: C.textOnDark }}
            className="text-[13px] font-medium leading-[1.8] sm:text-sm lg:text-[15px]"
          >
            {f.desc}
          </p>
        </motion.div>
      ))}
    </div>
  </section>
);

/* ---------- الهيرو + الشريط ---------- */
const Hero = () => (
  <>
    <HeroSection />
    <Features />
  </>
);

export default Hero;