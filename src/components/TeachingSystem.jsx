import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, CalendarDays, Zap, Clapperboard } from "lucide-react";

// عدّل المسار لو ملف الهيرو في مكان تاني
import { RegistrationModal } from "./Hero";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- نفس لوحة ألوان الهيرو ---------- */
const C = {
  purple: "#2D1469",
  purpleLight: "#4B2D8F",
  gold: "#E3A008",
  goldBright: "#F6BC3B",
  text: "#6B6880",
  textOnDark: "#D4CFE6",
  tint: "#E4DDF6",
  bg: "#F5F2FD",
  border: "#ECE8F7",
};

const FONT = "'Cairo', system-ui, sans-serif";

/* ---------- المميزات الأربعة ---------- */
const POINTS = [
  { Icon: Target, title: "تركيز كامل", desc: "كل الانتباه لطفلك وحده طول الحصة." },
  { Icon: CalendarDays, title: "مواعيد", desc: "حضرتك كولي أمر اللي بتختار الموعد المناسب للكورس أو للحصة." },
  { Icon: Zap, title: "سرعة مخصّصة", desc: "خطط تعليمية فردية حسب مستواه ومهاراته وميولة" },
  { Icon: Clapperboard, title: "يحضر مرتين", desc: "حصة لايف + نسخة مسجّلة يراجع بيها." },
];

/* ---------- كارت صغير ---------- */
const PointCard = ({ Icon, title, desc, index }) => (
  <motion.div
    initial={{ opacity: 0, y: 14 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
    style={{ borderColor: C.border }}
    className="flex items-start gap-3.5 rounded-2xl border bg-white p-4 sm:p-5"
  >
    <span
      aria-hidden
      style={{ backgroundColor: "rgba(227,160,8,0.14)", color: C.gold }}
      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl sm:h-12 sm:w-12"
    >
      <Icon className="h-5 w-5 sm:h-6 sm:w-6" strokeWidth={2} />
    </span>

    <div className="min-w-0">
      <h3
        style={{ color: C.purple }}
        className="text-[15px] font-extrabold leading-[1.6] sm:text-base"
      >
        {title}
      </h3>
      <p style={{ color: C.text }} className="text-[13px] font-bold leading-[1.8] sm:text-sm">
        {desc}
      </p>
    </div>
  </motion.div>
);

/* ---------- الكارت البنفسجي (1:1) ---------- */
const OneToOneCard = ({ onRegister }) => (
  <motion.div
    initial={{ opacity: 0, scale: 0.97 }}
    whileInView={{ opacity: 1, scale: 1 }}
    viewport={{ once: true, margin: "-40px" }}
    transition={{ duration: 0.6, ease: EASE }}
    style={{ background: `linear-gradient(135deg, ${C.purple}, ${C.purpleLight})` }}
    className="relative isolate flex flex-col items-center justify-center overflow-hidden rounded-3xl px-6 py-10 text-center sm:px-10 sm:py-12"
  >
    {/* دايرة زخرفية — أسفل الشمال */}
    <span
      aria-hidden
      className="pointer-events-none absolute -bottom-16 -left-12 -z-10 h-40 w-40 rounded-full bg-[#C75B8F]/30 sm:-bottom-20 sm:-left-14 sm:h-52 sm:w-52"
    />

    <p
      style={{ color: C.goldBright }}
      className="text-5xl font-black leading-[1.3] sm:text-6xl lg:text-7xl"
      dir="ltr"
    >
      1:1
    </p>

    <h3 className="mt-2 text-lg font-extrabold leading-[1.6] text-white sm:text-xl lg:text-2xl">
      طفل واحد. انستراكتور واحد.
    </h3>

    <p
      style={{ color: C.textOnDark }}
      className="mt-3 max-w-sm text-[13px] font-bold leading-[1.9] sm:text-sm"
    >
      منهج متكامل متدرّج — مش مجرد كورسات منفصلة — يخلّص طفلك المستوى وياخد
      شهادة إتمام وينتقل للي بعده.
    </p>

    <button
      type="button"
      onClick={onRegister}
      style={{ backgroundColor: C.goldBright, color: C.purple }}
      className="mt-6 inline-flex h-12 items-center justify-center rounded-full px-8 text-sm font-extrabold shadow-md shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:brightness-105 sm:text-base"
    >
      احجز الآن
    </button>
  </motion.div>
);

/* ---------- القسم الكامل ---------- */
const TeachingSystem = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <section
      dir="rtl"
      style={{ backgroundColor: C.bg, fontFamily: FONT }}
      className="w-full"
    >
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');`}</style>

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 py-10 sm:gap-10 sm:px-8 sm:py-14 lg:grid-cols-5 lg:gap-12 lg:px-12 lg:py-20">
        {/* ---------- النص + الكروت (يسار على الشاشات الكبيرة) ---------- */}
        <div className="flex flex-col items-start gap-3 text-start sm:gap-4 lg:order-2 lg:col-span-3">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ color: C.gold }}
            className="text-sm font-extrabold sm:text-base"
          >
            نظام التعليم عندنا
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.05, ease: EASE }}
            style={{ color: C.purple }}
            className="text-2xl font-black leading-[1.6] sm:text-3xl lg:text-4xl lg:leading-[1.55]"
          >
            متابعة فردية أونلاين — طفل واحد مع الانستراكتور
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: EASE }}
            style={{ color: C.text }}
            className="max-w-2xl text-[15px] font-bold leading-[1.9] sm:text-base lg:text-lg"
          >
            مش دروس في مجموعة — كل طفل بياخد حصته الخاصة (لايف) مع انستراكتور
            متخصص، وبتوصله نسخة مسجّلة من الشرح بعد كل حصة.
          </motion.p>

          <div className="mt-3 grid w-full grid-cols-1 gap-3 sm:mt-4 sm:grid-cols-2 sm:gap-4">
            {POINTS.map((p, i) => (
              <PointCard key={p.title} {...p} index={i} />
            ))}
          </div>
        </div>

        {/* ---------- كارت 1:1 (يمين على الشاشات الكبيرة) ---------- */}
        <div className="lg:order-1 lg:col-span-2">
          <OneToOneCard onRegister={() => setIsRegistrationOpen(true)} />
        </div>
      </div>

      <AnimatePresence>
        {isRegistrationOpen && (
          <RegistrationModal onClose={() => setIsRegistrationOpen(false)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default TeachingSystem;