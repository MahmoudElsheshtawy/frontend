
import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  User,
  Users,
  Phone,
  CalendarDays,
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
    `h-14 w-full rounded-2xl border-2 px-4 text-sm outline-none transition-all duration-300 ${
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
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#21113f]/50 p-4 backdrop-blur-md"
      style={{ fontFamily: FONT }}
    >
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.95 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[520px] overflow-hidden rounded-[26px] bg-white shadow-2xl"
      >
        <div className="h-1.5 bg-[#4D2B91]" />

        <div className="flex items-center justify-between bg-[#F4F0FB] px-5 py-5 sm:px-6">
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

        <form onSubmit={handleSubmit} noValidate className="space-y-5 p-5 sm:p-6">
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
              className={`flex h-14 items-center rounded-2xl border-2 px-4 transition-all duration-300 ${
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
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#4D2B91] text-base font-black text-white shadow-lg shadow-[#4D2B91]/20 transition hover:bg-[#3D2079]"
          >
            احجز الحصة التجريبية
            <span className="text-lg">←</span>
          </motion.button>

          <p className="text-center text-[11px] text-[#9990AA]">
            بياناتك تستخدم فقط للتواصل معك بخصوص الحجز.
          </p>
        </form>
      </motion.div>
    </motion.div>
  );
};

/* ================================
   HERO IMAGE
================================ */

const HeroImage = () => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        scale: 0.97,
      }}
      animate={{
        opacity: 1,
        scale: 1,
      }}
      transition={{
        duration: 0.7,
        delay: 0.15,
        ease: EASE,
      }}
      className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-xl"
    >
      <img
        src={assets.herooooo}
        alt="طفل يتعلم البرمجة على اللابتوب"
        draggable={false}
        className="aspect-[4/3] w-full select-none rounded-3xl object-cover shadow-[0_18px_40px_-18px_rgba(45,20,105,0.35)] sm:aspect-[16/11]"
      />
    </motion.div>
  );
};

/* ================================
   HERO SECTION
================================ */

const HeroSection = ({ onRegister }) => {
  const goToCourses = () => {
    document.getElementById("courses")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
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
      {/* Background Circle */}

      <span
        aria-hidden
        style={{
          backgroundColor: C.tint,
        }}
        className="pointer-events-none absolute -left-20 -top-24 -z-10 h-[200px] w-[200px] rounded-full sm:-left-24 sm:-top-32 sm:h-[320px] sm:w-[320px]"
      />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-8 px-5 pb-10 pt-8 sm:gap-10 sm:px-8 sm:py-12 lg:grid-cols-2 lg:gap-14 lg:px-12 lg:py-14">
        {/* Text Content */}

        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start gap-4 text-start sm:gap-5"
        >
          {/* Badge */}

          <motion.span
            variants={fade}
            style={{
              backgroundColor: C.purple,
            }}
            className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold text-white sm:text-sm lg:text-[15px]"
          >
            <span aria-hidden>🚀</span>

            <span>
              بالبرمجة نبني،{" "}
              <span style={{ color: C.gold }}>
                وبالقيم نلهم
              </span>
            </span>
          </motion.span>

          {/* Heading */}

          <motion.h1
            variants={fade}
            style={{
              color: C.darkPurple,
            }}
            className="text-[1.8rem] font-black leading-[1.4] sm:text-4xl sm:leading-[1.35] lg:text-[2.9rem] xl:text-[3.2rem]"
          >
            أول أكاديمية
            <br />

            لتعليم الأطفال

            <span
              className="block"
              style={{
                color: C.gold,
              }}
            >
              البرمجة والقيم
            </span>
          </motion.h1>

          {/* Description */}

          <motion.p
            variants={fade}
            style={{
              color: C.text,
            }}
            className="max-w-lg text-[15px] font-bold leading-[1.9] sm:text-base lg:text-lg"
          >
            متابعة فردية أونلاين من 5 لـ 17 سنة — طفلك يتعلّم
            البرمجة الحقيقية، ويكتسب القيم التربوية من خلال
            قصص الأنبياء والصحابة.
          </motion.p>

          {/* Buttons */}

          <motion.div
            variants={fade}
            className="mt-1 grid w-full grid-cols-2 gap-3 sm:flex sm:w-auto"
          >
            {/* Register Button */}

            <motion.button
              type="button"
              onClick={onRegister}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -3 }}
              style={{
                backgroundColor: C.purple,
                borderColor: C.purple,
              }}
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 px-3 text-sm font-bold text-white shadow-md shadow-[#2D1469]/20 transition-colors duration-300 hover:!bg-[#44208F] sm:px-8 sm:text-base lg:h-14 lg:text-[17px]"
            >
              احجز حصة تجريبية
            </motion.button>

            {/* Courses Button */}

            <motion.button
              type="button"
              onClick={goToCourses}
              whileTap={{ scale: 0.96 }}
              whileHover={{ y: -3 }}
              style={{
                borderColor: C.purple,
                color: C.purple,
              }}
              className="flex h-12 items-center justify-center whitespace-nowrap rounded-xl border-2 bg-white px-3 text-sm font-bold transition-colors duration-300 hover:!bg-[#2D1469] hover:!text-white sm:px-8 sm:text-base lg:h-14 lg:text-[17px]"
            >
              اعرف الكورسات
            </motion.button>
          </motion.div>

          {/* Note */}

          <motion.p
            variants={fade}
            style={{
              color: C.text,
            }}
            className="flex items-center gap-2 text-[13px] font-medium sm:text-sm lg:text-[15px]"
          >
            <span aria-hidden>🎟️</span>

            <span>
              الحصة التجريبية{" "}
              <strong
                className="font-extrabold"
                style={{
                  color: C.darkPurple,
                }}
              >
                بمبلغ رمزي
              </strong>
            </span>
          </motion.p>
        </motion.div>

        {/* Hero Image */}

        <HeroImage />
      </div>
    </section>
  );
};

/* ================================
   FEATURES ICONS
================================ */

const IconLaptop = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 sm:h-8 sm:w-8"
    aria-hidden
  >
    <rect
      x="2.5"
      y="4"
      width="19"
      height="13"
      rx="2"
      fill={C.gold}
    />

    <rect
      x="4.5"
      y="6"
      width="15"
      height="9"
      rx="1"
      fill="#2D1469"
    />

    <path
      d="M8 9.2l-1.8 1.5L8 12.2M16 9.2l1.8 1.5-1.8 1.8M13 8.6l-2 5"
      stroke="#fff"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />

    <path
      d="M1.5 20h21a1 1 0 0 1-1 1h-19a1 1 0 0 1-1-1z"
      fill={C.gold}
      opacity="0.75"
    />
  </svg>
);

const IconReport = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 sm:h-8 sm:w-8"
    aria-hidden
  >
    <rect
      x="4"
      y="3"
      width="16"
      height="19"
      rx="2.5"
      fill={C.gold}
    />

    <rect
      x="6.5"
      y="6"
      width="11"
      height="13"
      rx="1.5"
      fill="#2D1469"
    />

    <path
      d="M9 15.5v-3M12 15.5V9.5M15 15.5v-4.5"
      stroke="#fff"
      strokeWidth="1.6"
      strokeLinecap="round"
    />

    <rect
      x="9"
      y="1.8"
      width="6"
      height="3"
      rx="1.2"
      fill="#fff"
    />
  </svg>
);

const IconBrain = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 sm:h-8 sm:w-8"
    aria-hidden
  >
    <path
      d="M9.5 2.5A2.75 2.75 0 0 0 6.8 5.2c-1.9.4-2.9 2.4-2 4a3.2 3.2 0 0 0-1 4.9 3.2 3.2 0 0 0 2.4 5.3c.7 1.3 2.4 1.9 3.8 1.2V4.2c0-.9.4-1.5-.5-1.7z"
      fill={C.gold}
    />

    <path
      d="M14.5 2.5a2.75 2.75 0 0 1 2.7 2.7c1.9.4 2.9 2.4 2 4a3.2 3.2 0 0 1 1 4.9 3.2 3.2 0 0 1-2.4 5.3c-.7 1.3-2.4 1.9-3.8 1.2V4.2c0-.9-.4-1.5.5-1.7z"
      fill="#fff"
      opacity="0.92"
    />

    <circle
      cx="10"
      cy="9"
      r="1.1"
      fill="#2D1469"
    />

    <circle
      cx="14"
      cy="9"
      r="1.1"
      fill={C.gold}
    />

    <path
      d="M11 12.5h2M11 15h2"
      stroke="#2D1469"
      strokeWidth="1.2"
      strokeLinecap="round"
    />
  </svg>
);

const IconHeart = () => (
  <svg
    viewBox="0 0 24 24"
    className="h-7 w-7 sm:h-8 sm:w-8"
    aria-hidden
  >
    <path
      d="M12 21.5S3.5 16 2 10.8C.9 7 3.2 3.6 6.7 3.6c2.1 0 3.6 1.1 4.3 2.5h2c.7-1.4 2.2-2.5 4.3-2.5 3.5 0 5.8 3.4 4.7 7.2-1.5 5.2-10 10.7-10 10.7z"
      fill={C.gold}
    />

    <path
      d="M6 12h3l1.5-3 2.5 5L14.5 12H18"
      stroke="#2D1469"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  </svg>
);

/* ================================
   FEATURES DATA
================================ */

const FEATURES = [
  {
    icon: <IconLaptop />,
    title: "حصص أونلاين فردية",
    desc: "طفل واحد مع الانستراكتور، تركيز كامل.",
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
    title: "غرس قيم تربوية",
    desc: "القيم مع المهارة في كل رحلة تعلّم.",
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
      className="w-full"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-x-5 gap-y-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-4 lg:gap-x-10 lg:px-12 lg:py-14">
        {FEATURES.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{
              opacity: 0,
              y: 14,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              margin: "-40px",
            }}
            transition={{
              duration: 0.5,
              delay: index * 0.08,
              ease: EASE,
            }}
            className="flex flex-col items-start gap-3"
          >
            <span
              aria-hidden
              className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/10 ring-1 ring-white/15 sm:h-14 sm:w-14"
            >
              {feature.icon}
            </span>

            <h3 className="text-[15px] font-extrabold leading-snug text-white sm:text-lg">
              {feature.title}
            </h3>

            <p
              style={{
                color: C.textOnDark,
              }}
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
  const [isRegistrationOpen, setIsRegistrationOpen] =
    useState(false);

  return (
    <>
      <HeroSection
        onRegister={() => setIsRegistrationOpen(true)}
      />

      <Features />

      <AnimatePresence>
        {isRegistrationOpen && (
          <RegistrationModal
            onClose={() => setIsRegistrationOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export { RegistrationModal };

export default Hero;