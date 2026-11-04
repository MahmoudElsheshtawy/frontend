import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Sparkles } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- حركات دخول ---------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

const goToTracks = () =>
  document
    .getElementById("tracks")
    ?.scrollIntoView({ behavior: "smooth", block: "start" });

/* ---------- صورة اللوجو ---------- */
const LogoVisual = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.8, delay: 0.2, ease: EASE }}
    className="relative mx-auto flex w-full max-w-md items-center justify-center lg:max-w-lg"
  >
    {/* الصورة بحركة طفو لطيفة دون أي ألوان أو ظلال تحتها */}
    <motion.img
      src={assets.heeeroo}
      alt="شعار عهد أكاديمي"
      draggable={false}
      animate={{ y: [0, -10, 0] }}
      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
      className="w-full max-w-[360px] select-none object-contain sm:max-w-[420px] lg:max-w-[460px]"
    />
  </motion.div>
);

/* ---------- القسم الرئيسي (Hero) ---------- */
const Hero = () => {
  return (
    <section
      dir="rtl"
      className="relative isolate flex min-h-[80vh] w-full items-center overflow-hidden rounded-b-[36px] bg-[#2A2566] text-white shadow-2xl"
    >
      {/* دوائر خلفية مسطحة (من غير blur) — أعلى اليمين وأسفل الشمال */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-20 -top-32 -z-10 h-[400px] w-[400px] rounded-full bg-[#46408f]/55"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-36 left-[10%] -z-10 h-[300px] w-[300px] rounded-full bg-[#FF6A3D]/20"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 px-6 py-12 md:px-10 lg:grid-cols-2 lg:gap-12 lg:px-16 lg:py-20">
        {/* ---------- النص المحتوى (يمين) ---------- */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-center gap-6 text-center lg:items-start lg:text-start"
        >
          {/* شارة الترحيب */}
          <motion.span
            variants={fade}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#FFE0BC] backdrop-blur-md sm:text-sm"
          >
            <Sparkles size={15} className="text-[#FFC24B]" />
            مرحباً بك في
          </motion.span>

          {/* العنوان الرئيسي */}
          <motion.h1
            variants={fade}
            className="text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            عهد <span className="text-[#FFC24B]">أكاديمي</span>
          </motion.h1>

          {/* العنوان الفرعي */}
          <motion.h2
            variants={fade}
            className="max-w-xl text-xl font-extrabold leading-snug text-white/95 sm:text-2xl lg:text-3xl"
          >
            رحلة تعليمية لتعلم البرمجة{" "}
            <span className="mt-1 block text-[#FFE0BC]">
              وصناعة الإبداع والقيم
            </span>
          </motion.h2>

          {/* النص الوصفي */}
          <motion.p
            variants={fade}
            className="max-w-lg text-base leading-relaxed text-white/80 sm:text-lg"
          >
            منصة مخصصة لتعليم الأطفال واليافعين البرمجة بطريقة ممتعة ومبتكرة عن طريق قصص الأنبياء والتجارب التفاعلية.
          </motion.p>

          {/* الأزرار — أصغر، والهافر بنفسجي للاتنين (تغيير لون فقط) */}
          <motion.div
            variants={fade}
            className="mt-1 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row lg:justify-start"
          >
            {/* الزر الرئيسي */}
            <Link
              to="/register"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#E24A1E] px-5 py-2.5 text-sm font-bold text-white transition-colors duration-300 hover:bg-violet-600 sm:w-auto sm:text-[15px]"
            >
              ابدأ الرحلة مع طفلك
              <ArrowLeft size={16} strokeWidth={2.4} />
            </Link>

            {/* الزر الثانوي */}
            <button
              type="button"
              onClick={goToTracks}
              className="w-full rounded-xl border border-white/20 bg-white/10 px-5 py-2.5 text-sm font-bold text-white backdrop-blur-sm transition-colors duration-300 hover:border-violet-600 hover:bg-violet-600 sm:w-auto sm:text-[15px]"
            >
              استكشف الكورسات
            </button>
          </motion.div>

          {/* الشعار التوجيهي السفلي */}
          <motion.p
            variants={fade}
            className="mt-2 flex items-center gap-3 text-sm font-semibold text-[#FFE0BC] sm:text-base"
          >
            <span aria-hidden className="h-0.5 w-6 rounded-full bg-[#FFC24B]" />
            بالبرمجة نبني، وبالقصص نلهم ☘
          </motion.p>
        </motion.div>

        {/* ---------- الصورة والعرض البصري (يسار) ---------- */}
        <LogoVisual />
      </div>
    </section>
  );
};

export default Hero;