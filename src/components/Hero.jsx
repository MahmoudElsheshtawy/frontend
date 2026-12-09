import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  User,
  Users,
  Phone,
  CalendarDays,
  GraduationCap,
} from "lucide-react";

import { assets } from "../assets/frontend_assets/assets";

const WHATSAPP_NUMBER = "201121360736";

const FONT = "'Cairo', sans-serif";

const C = {
  purple: "#4D2B91",
  darkPurple: "#2D1469",
  gold: "#E3A008",
  text: "#6B6880",
  textOnDark: "#BDB8D1",
  band: "#2D1469",
  tint: "#E4DDF6",
  bgTop: "#F5F2FD",
};

const EASE = [0.25, 0.1, 0.25, 1];

/* ================================
   ANIMATIONS
================================ */

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const fade = {
  hidden: {
    opacity: 0,
    y: 16,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: EASE,
    },
  },
};

/* ================================
   REGISTRATION MODAL
================================ */

const RegistrationModal = ({ onClose }) => {
  const [parentName, setParentName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [errors, setErrors] = useState({});
  const [shakeFields, setShakeFields] = useState(false);

  const ages = Array.from({ length: 13 }, (_, index) => index + 5);

  // منع سكرول الصفحة اللي ورا المودال
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  const clearError = (field) => {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!parentName.trim()) newErrors.parentName = "من فضلك أدخل اسم ولي الأمر";
    if (!studentName.trim()) newErrors.studentName = "من فضلك أدخل اسم الطالب";
    if (!phone.trim()) {
      newErrors.phone = "من فضلك أدخل رقم الواتساب";
    } else if (phone.length < 10) {
      newErrors.phone = "من فضلك أدخل رقم واتساب صحيح";
    }
    if (!age) newErrors.age = "من فضلك اختر عمر الطالب";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setShakeFields(true);
      window.setTimeout(() => setShakeFields(false), 500);
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const parentPhone = phone.startsWith("0")
      ? `+20${phone.slice(1)}`
      : `+20${phone}`;

    const message = `
🎓 طلب حجز حصة تجريبية - عهد أكاديمي

👨‍👩‍👧 اسم ولي الأمر: ${parentName}

👦 اسم الطالب: ${studentName}

🎂 عمر الطالب: ${age} سنة

📱 رقم التواصل: ${parentPhone}

نرجو التواصل لتحديد موعد الحصة التجريبية.
`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  const fieldClass = (field) =>
    `h-12 w-full rounded-2xl border-2 px-4 text-sm sm:h-14 outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-500 bg-red-50 text-red-900 placeholder:text-red-300 focus:ring-2 focus:ring-red-300"
        : "border-transparent bg-[#F5F1FB] text-[#2D1469] placeholder:text-[#AAA0BE] focus:border-[#4D2B91] focus:ring-2 focus:ring-[#4D2B91]/20"
    }`;

  const ErrorMessage = ({ field }) =>
    errors[field] ? (
      <motion.p
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        className="mt-2 text-xs font-bold text-red-500"
        role="alert"
      >
        ⚠ {errors[field]}
      </motion.p>
    ) : null;

  const shakeAnimation = shakeFields
    ? { x: [0, -6, 6, -5, 5, 0] }
    : { x: 0 };

  return (
    <motion.div
      dir="rtl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[9999] overflow-y-auto overscroll-contain bg-[#21113f]/50 backdrop-blur-md"
      style={{ fontFamily: FONT }}
    >
      <div className="flex min-h-full items-center justify-center px-3 py-6 sm:p-4">
        <motion.div
          initial={{ opacity: 0, y: 35, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 25, scale: 0.95 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-[520px] overflow-hidden rounded-[26px] bg-white shadow-2xl"
        >
          <div className="h-1.5 bg-[#4D2B91]" />

          <div className="flex items-center justify-between bg-[#F4F0FB] px-4 py-4 sm:px-6 sm:py-5">
            <div>
              <h2 className="text-lg font-black text-[#2D1469] sm:text-xl">
                احجز حصة تجريبية
              </h2>
              <p className="mt-1 text-xs text-[#89809E]">
                سجّل بيانات طفلك وسنتواصل معك قريبًا
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#777] transition hover:bg-red-50 hover:text-red-500"
            >
              <X size={19} />
            </button>
          </div>

          <form onSubmit={handleSubmit} noValidate className="space-y-4 p-4 sm:space-y-5 sm:p-6">
            {/* Parent Name */}
            <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
                <Users size={17} /> اسم ولي الأمر
              </label>
              <input
                type="text"
                value={parentName}
                onChange={(e) => {
                  setParentName(e.target.value);
                  if (e.target.value.trim()) clearError("parentName");
                }}
                placeholder="اسم الأب أو الأم"
                aria-invalid={Boolean(errors.parentName)}
                className={fieldClass("parentName")}
              />
              <AnimatePresence><ErrorMessage field="parentName" /></AnimatePresence>
            </motion.div>

            {/* Student Name */}
            <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
                <User size={17} /> اسم الطالب
              </label>
              <input
                type="text"
                value={studentName}
                onChange={(e) => {
                  setStudentName(e.target.value);
                  if (e.target.value.trim()) clearError("studentName");
                }}
                placeholder="اسم الطالب بالكامل"
                aria-invalid={Boolean(errors.studentName)}
                className={fieldClass("studentName")}
              />
              <AnimatePresence><ErrorMessage field="studentName" /></AnimatePresence>
            </motion.div>

            {/* Phone */}
            <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
              <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
                <Phone size={17} /> رقم الواتساب
              </label>
              <div
                className={`flex h-12 items-center rounded-2xl border-2 px-4 sm:h-14 transition-all duration-300 ${
                  errors.phone
                    ? "border-red-500 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                    : "border-transparent bg-[#F5F1FB] focus-within:border-[#4D2B91] focus-within:ring-2 focus-within:ring-[#4D2B91]/20"
                }`}
              >
                <span
                  dir="ltr"
                  className={`shrink-0 border-l pl-3 text-sm font-black ${
                    errors.phone ? "border-red-200 text-red-500" : "border-[#DDD4EB] text-[#2D1469]"
                  }`}
                >
                  +20
                </span>
                <input
                  type="tel"
                  dir="ltr"
                  value={phone}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, "").slice(0, 11);
                    setPhone(value);
                    if (value.length >= 10) clearError("phone");
                    else if (errors.phone) {
                      setErrors((prev) => ({
                        ...prev,
                        phone: value ? "رقم الواتساب غير مكتمل" : "من فضلك أدخل رقم الواتساب",
                      }));
                    }
                  }}
                  placeholder="1012345678"
                  aria-invalid={Boolean(errors.phone)}
                  className={`min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#AAA0BE] ${
                    errors.phone ? "text-red-900 placeholder:text-red-300" : "text-[#2D1469]"
                  }`}
                />
              </div>
              <AnimatePresence><ErrorMessage field="phone" /></AnimatePresence>
            </motion.div>

            {/* Age Selection */}
            <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
              <label className="mb-3 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
                <CalendarDays size={17} /> عمر الطالب
              </label>
              <div className="flex flex-wrap gap-2">
                {ages.map((item) => {
                  const selected = age === String(item);
                  return (
                    <motion.button
                      key={item}
                      type="button"
                      whileTap={{ scale: 0.88 }}
                      onClick={() => {
                        setAge(String(item));
                        clearError("age");
                      }}
                      aria-pressed={selected}
                      className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border-2 text-sm font-bold transition-all duration-200 ${
                        selected
                          ? "border-[#4D2B91] bg-[#4D2B91] text-white shadow-md shadow-[#4D2B91]/25"
                          : errors.age
                          ? "border-red-300 bg-red-50 text-red-500 hover:bg-red-100"
                          : "border-transparent bg-[#F3EFFB] text-[#4D2B91] hover:bg-[#E8DFF7]"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="selectedAge"
                          className="absolute inset-0 rounded-xl bg-[#4D2B91]"
                          transition={{ type: "spring", stiffness: 450, damping: 30 }}
                        />
                      )}
                      <span className="relative z-10">{item}</span>
                    </motion.button>
                  );
                })}
              </div>
              <AnimatePresence mode="wait">
                {errors.age ? (
                  <ErrorMessage field="age" />
                ) : age ? (
                  <motion.p
                    key={age}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -5 }}
                    className="mt-3 text-xs font-bold text-[#4D2B91]"
                  >
                    ✓ تم اختيار عمر {age} سنة
                  </motion.p>
                ) : null}
              </AnimatePresence>
            </motion.div>

            {/* Submit Button */}
            <motion.button
              type="submit"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              animate={shakeFields ? { x: [0, -6, 6, -5, 5, 0] } : { x: 0 }}
              transition={{ duration: 0.4 }}
              className="flex h-12 w-full items-center justify-center gap-2 rounded-full bg-[#4D2B91] sm:h-14 text-base font-black text-white shadow-lg shadow-[#4D2B91]/20 transition hover:bg-[#3D2079]"
            >
              احجز الحصة التجريبية
              <span className="text-lg">←</span>
            </motion.button>

            <p className="text-center text-[11px] text-[#9990AA]">
              بياناتك تستخدم فقط للتواصل معك بخصوص الحجز.
            </p>
          </form>
        </motion.div>
      </div>
    </motion.div>
  );
};

/* ================================
   HERO IMAGE
================================ */
const HeroImage = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.97 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.7, delay: 0.15, ease: EASE }}
    className="mx-auto w-full max-w-[420px] sm:max-w-[520px] sm:px-0 lg:max-w-[600px] xl:max-w-[680px]"
  >
    <img
      src={assets.mainnnnnnu}
      alt="طفل يتعلم البرمجة على اللابتوب"
      draggable={false}
      className="block h-auto w-full select-none rounded-2xl shadow-[0_8px_24px_-16px_rgba(45,20,105,0.18)] sm:rounded-3xl"
    />
  </motion.div>
);

/* ================================
   BRAND BADGE (عهد أكاديمي)
================================ */
const BrandBadge = () => (
  <motion.div
    variants={fade}
    className="relative inline-flex items-center gap-3 overflow-hidden rounded-full py-1.5 pe-6 ps-1.5 ring-2 ring-[#E3A008] shadow-[0_12px_26px_-10px_rgba(45,20,105,0.7)]"
    style={{ background: `linear-gradient(135deg, ${C.darkPurple} 0%, ${C.purple} 100%)` }}
  >
    {/* لمعة خفيفة */}
    <span
      aria-hidden
      className="pointer-events-none absolute -top-6 end-3 h-12 w-12 rounded-full bg-white/10 blur-md"
    />

    {/* الطاقية بيضا جوه دايرة */}
    <span
      aria-hidden
      className="relative grid h-9 w-9 place-items-center rounded-full bg-white/15 ring-1 ring-white/30 sm:h-10 sm:w-10"
    >
      <GraduationCap className="h-5 w-5 text-white sm:h-[22px] sm:w-[22px]" strokeWidth={2.2} />
    </span>

    <span className="relative text-lg font-black leading-none text-white sm:text-xl lg:text-2xl">
      عهد <span style={{ color: C.gold }}>أكاديمي</span>
    </span>
  </motion.div>
);

/* ================================
   HERO SECTION
================================ */
const HeroSection = ({ onRegister }) => {
  const goToCourses = () => {
    document
      .getElementById("courses")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <section
      dir="rtl"
      style={{
        fontFamily: FONT,
        background: `linear-gradient(to bottom, ${C.bgTop}, #ffffff)`,
      }}
      className="relative isolate w-full overflow-hidden lg:flex lg:min-h-[70vh] lg:items-center"
    >
      <span
        aria-hidden
        style={{ backgroundColor: C.tint }}
        className="pointer-events-none absolute -left-20 -top-24 -z-10 h-[200px] w-[200px] rounded-full sm:-left-24 sm:-top-32 sm:h-[320px] sm:w-[320px]"
      />

      <div className="mx-auto grid w-full max-w-[1400px] items-center gap-5 px-4 pb-6 pt-5 sm:gap-8 sm:px-8 sm:py-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.45fr)] lg:gap-6 lg:px-6 lg:py-6">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-4 text-start sm:gap-5"
        >
          {/* اسم الأكاديمية */}
          <BrandBadge />

          <motion.h1
            variants={fade}
            style={{ color: C.darkPurple }}
            className="text-[1.8rem] font-black leading-[1.4] sm:text-4xl sm:leading-[1.35] lg:text-[2.5rem] xl:text-[3.2rem]"
          >
            أول أكاديمية بتعلّم
            <span className="block" style={{ color: C.gold }}>
              البرمجة والقيم التربوية
            </span>
          </motion.h1>

          <motion.p
            variants={fade}
            style={{ color: C.text }}
            className="max-w-lg text-[15px] font-bold leading-[1.9] sm:text-base lg:text-lg"
          >
            طفلك يتعلّم البرمجة من التأسيس للاحتراف، ويكتسب القيم التربوية من
            خلال قصص الأنبياء والصحابة.أونلاين من سن 5 إلى 17 سنة
          </motion.p>

          <motion.div
            variants={fade}
            className="mt-1 grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto sm:flex-wrap"
          >
            <motion.button
              type="button"
              onClick={onRegister}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -3 }}
              style={{ backgroundColor: C.purple, borderColor: C.purple }}
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 px-3 text-sm font-bold text-white shadow-md shadow-[#2D1469]/20 transition-colors duration-300 hover:!bg-[#44208F] sm:px-6 sm:text-base lg:h-14 lg:text-[17px]"
            >
              احجز حصة تجريبية
            </motion.button>

            <motion.button
              type="button"
              onClick={goToCourses}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -3 }}
              style={{ borderColor: C.purple, color: C.purple }}
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 bg-white px-3 text-sm font-bold transition-colors duration-300 hover:!bg-[#2D1469] hover:!text-white sm:px-6 sm:text-base lg:h-14 lg:text-[17px]"
            >
              اعرف الكورسات
            </motion.button>
          </motion.div>

          <motion.p
            variants={fade}
            style={{ color: C.text }}
            className="flex items-center gap-2 text-[13px] font-medium sm:text-sm lg:text-[15px]"
          >
            <span aria-hidden>🎟️</span>
            <span>
              الحصة التجريبية{" "}
              <strong className="font-extrabold" style={{ color: C.darkPurple }}>
                بمبلغ رمزي
              </strong>
            </span>
          </motion.p>
        </motion.div>

        <HeroImage />
      </div>
    </section>
  );
};

/* ================================
   FEATURES ICONS
================================ */

const iconCls = "h-8 w-8 sm:h-9 sm:w-9";

/* حصص فردية: لابتوب + مدرّس/طالب + نقطة بث مباشر */
const IconLaptop = () => (
  <svg viewBox="0 0 24 24" className={iconCls} aria-hidden>
    <rect x="2.5" y="4" width="19" height="13" rx="2" fill={C.gold} />
    <rect x="4.5" y="6" width="15" height="9" rx="1" fill="#2D1469" />
    <circle cx="12" cy="9.3" r="1.9" fill="#fff" />
    <path d="M8.6 14.2c.4-2 1.8-3 3.4-3s3 1 3.4 3z" fill="#fff" />
    <circle cx="17.6" cy="7.7" r="0.9" fill="#4ADE80" />
    <path d="M1.5 20h21a1 1 0 0 1-1 1h-19a1 1 0 0 1-1-1z" fill={C.gold} opacity="0.75" />
  </svg>
);

/* تقرير شهري: ورقة + رسم بياني + علامة صح */
const IconReport = () => (
  <svg viewBox="0 0 24 24" className={iconCls} aria-hidden>
    <rect x="3.5" y="2.5" width="15" height="19" rx="2.5" fill={C.gold} />
    <rect x="6" y="5.5" width="10" height="13" rx="1.5" fill="#2D1469" />
    <path d="M8.2 15.5v-2.5M11 15.5v-5M13.8 15.5v-3.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" />
    <rect x="8" y="1.3" width="6" height="3" rx="1.2" fill="#fff" />
    <circle cx="18.2" cy="18.2" r="4.2" fill="#fff" />
    <path d="M16.2 18.3l1.5 1.5 2.6-3" stroke="#2D1469" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
  </svg>
);

/* مهارات التفكير: لمبة فكرة */
const IconBrain = () => (
  <svg viewBox="0 0 24 24" className={iconCls} aria-hidden>
    <path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V17h5v-1.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill={C.gold} />
    <rect x="9.5" y="18" width="5" height="1.6" rx="0.8" fill="#fff" />
    <rect x="10.5" y="20.2" width="3" height="1.4" rx="0.7" fill="#fff" />
    <path d="M10.3 9.3l1.7 2.2 1.7-2.2" stroke="#2D1469" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M12 .6v1.2M4 3.6l.9.9M20 3.6l-.9.9M1.6 9.5h1.3M21.1 9.5h1.3" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" />
  </svg>
);

/* القيم التربوية: كتاب (قصص) + قلب */
const IconHeart = () => (
  <svg viewBox="0 0 24 24" className={iconCls} aria-hidden>
    <path d="M2.5 10c3-1 6-.8 9.5 1.2v10c-3.5-2-6.5-2.2-9.5-1.2z" fill={C.gold} />
    <path d="M21.5 10c-3-1-6-.8-9.5 1.2v10c3.5-2 6.5-2.2 9.5-1.2z" fill={C.gold} opacity="0.8" />
    <path d="M12 9.2S7.4 6.3 7.4 3.9A2.3 2.3 0 0 1 12 3.3a2.3 2.3 0 0 1 4.6.6C16.6 6.3 12 9.2 12 9.2z" fill="#fff" />
  </svg>
);

/* ================================
   FEATURES DATA
================================ */

const FEATURES = [
  {
    icon: <IconLaptop />,
    title: "حصص فردية (Private)",
    desc: "أونلاين من سن 5 إلى 17 سنة، طفل واحد مع الانستراكتور وتركيز كامل.",
  },
  {
    icon: <IconReport />,
    title: "تقرير شهري لولي الأمر",
    desc: "متابعة واضحة لتقدّم طفلك أول بأول.",
  },
  {
    icon: <IconBrain />,
    title: "بناء مهارات التفكير",
    desc: "تفكير منطقي وحل مشكلات وإبداع.",
  },
  {
    icon: <IconHeart />,
    title: "غرس القيم التربوية",
    desc: "من خلال قصص الأنبياء والصحابة.",
  },
];

/* ================================
   FEATURES SECTION
================================ */

const Features = () => {
  return (
    <section
      dir="rtl"
      style={{
        backgroundColor: C.band,
        fontFamily: FONT,
      }}
      className="relative z-10 w-full shadow-[0_-16px_32px_-16px_rgba(45,20,105,0.5)]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-1 py-9 sm:gap-7 sm:px-[18px] sm:py-12 lg:grid-cols-4 lg:gap-8 lg:px-4 lg:py-14">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
            className="flex flex-col items-center gap-3 rounded-3xl bg-[#3A1D80] px-3 py-6 text-center ring-1 ring-white/10 shadow-[0_16px_30px_-12px_rgba(12,4,40,0.75)] sm:px-5 sm:py-8"
          >
            <span
              aria-hidden
              className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/20 shadow-[0_8px_20px_-6px_rgba(227,160,8,0.45)] sm:h-16 sm:w-16"
            >
              {feature.icon}
            </span>

            <h3 className="text-[15px] font-extrabold leading-snug text-white sm:text-lg">
              {feature.title}
            </h3>

            <p
              style={{ color: "#E3DEF3" }}
              className="text-[13px] font-medium leading-[1.8] sm:text-sm lg:text-[15px]"
            >
              {feature.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

/* ================================
   MAIN HERO
================================ */

const Hero = () => {
  const [isRegistrationOpen, setIsRegistrationOpen] = useState(false);

  return (
    <>
      <HeroSection onRegister={() => setIsRegistrationOpen(true)} />

      <Features />

      <AnimatePresence>
        {isRegistrationOpen && (
          <RegistrationModal onClose={() => setIsRegistrationOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
};

export { RegistrationModal };

export default Hero;