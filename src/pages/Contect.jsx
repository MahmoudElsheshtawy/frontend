import React from "react";
import { motion } from "framer-motion";
import {
  FaWhatsapp,
  FaEnvelope,
  FaArrowLeft,
  FaCode,
} from "react-icons/fa";

const WHATSAPP_NUMBER = "201121360736";
const EMAIL = "info@3hdacademy.com";

const EASE = [0.25, 0.1, 0.25, 1];

/* ---------- حركات دخول بسيطة جدًا ---------- */
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const fade = {
  hidden: { opacity: 0, y: 12 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const Contact = () => {
  return (
    <section
      dir="rtl"
      className="relative isolate overflow-hidden border-t border-emerald-100 bg-stone-50 px-4 py-16 sm:px-8 sm:py-20 lg:px-24 lg:py-24"
    >
      {/* خلفية: ألوان خفيفة متداخلة وثابتة */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_12%_10%,rgba(110,231,183,0.30),transparent_50%),radial-gradient(ellipse_at_88%_20%,rgba(252,211,77,0.28),transparent_50%),radial-gradient(ellipse_at_50%_60%,rgba(190,242,100,0.20),transparent_55%),radial-gradient(ellipse_at_10%_92%,rgba(252,211,77,0.24),transparent_50%),radial-gradient(ellipse_at_90%_90%,rgba(110,231,183,0.26),transparent_50%)]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 -z-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-20 -left-20 -z-10 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl"
      />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="mx-auto max-w-5xl"
      >
        {/* العنوان */}
        <div className="mb-14 text-center sm:mb-16">
          <motion.div
            variants={fade}
            className="mb-5 inline-flex items-center gap-3 rounded-full border border-emerald-100 bg-white/80 px-5 py-2.5 backdrop-blur"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            <span className="text-sm font-bold text-emerald-800">
              نحن هنا لمساعدتك
            </span>
          </motion.div>

          <motion.h1
            variants={fade}
            className="text-3xl font-extrabold leading-tight text-slate-900 sm:text-4xl lg:text-5xl"
          >
            تواصل مع{" "}
            <span className="relative inline-block text-emerald-700">
              عهد أكاديمي
              <span className="absolute -bottom-2 right-0 h-1 w-full rounded-full bg-gradient-to-l from-amber-400 to-emerald-600" />
            </span>
          </motion.h1>

          <motion.p
            variants={fade}
            className="mx-auto mt-7 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base lg:text-lg"
          >
            عندك سؤال أو حابب تعرف أكتر عن رحلتك في تعلم البرمجة؟
            فريق عهد أكاديمي جاهز يساعدك ويجاوب عن كل استفساراتك.
          </motion.p>
        </div>

        {/* كروت التواصل */}
        <div className="grid items-stretch gap-6 md:grid-cols-2">
          {/* واتساب */}
          <motion.a
            variants={fade}
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
              "مرحبًا عهد أكاديمي، أريد الاستفسار عن الدورات التعليمية."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل مع عهد أكاديمي عبر واتساب"
            whileHover={{ scale: 1.02 }}
            className="group relative flex min-h-40 items-center gap-5 overflow-hidden rounded-3xl border-2 border-emerald-200 bg-white p-6 shadow-md shadow-slate-900/5 transition-colors duration-300 hover:border-emerald-300 sm:p-8"
          >
            <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-emerald-100/70" />

            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition-colors duration-300 group-hover:bg-emerald-600 group-hover:text-white sm:h-[72px] sm:w-[72px]">
              <FaWhatsapp className="text-3xl sm:text-4xl" />
            </div>

            <div className="relative min-w-0 flex-1">
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                تواصل عبر واتساب
              </h2>

              <p className="mt-2 text-sm leading-7 text-slate-600">
                استفسر عن الدورات والتفاصيل بسهولة.
              </p>

              <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                ابدأ المحادثة
                <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
              </span>
            </div>
          </motion.a>

          {/* الإيميل */}
          <motion.a
            variants={fade}
            href={`mailto:${EMAIL}?subject=${encodeURIComponent(
              "استفسار عن عهد أكاديمي"
            )}&body=${encodeURIComponent(
              "مرحبًا فريق عهد أكاديمي،\n\nأرغب في الاستفسار عن الدورات التعليمية.\n\nشكرًا لكم."
            )}`}
            aria-label="تواصل مع عهد أكاديمي عبر البريد الإلكتروني"
            whileHover={{ scale: 1.02 }}
            className="group relative flex min-h-40 items-center gap-5 overflow-hidden rounded-3xl border-2 border-amber-200 bg-white p-6 shadow-md shadow-slate-900/5 transition-colors duration-300 hover:border-amber-300 sm:p-8"
          >
            <div className="absolute -left-8 -top-8 h-28 w-28 rounded-full bg-amber-100/70" />

            <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700 transition-colors duration-300 group-hover:bg-amber-400 group-hover:text-amber-950 sm:h-[72px] sm:w-[72px]">
              <FaEnvelope className="text-2xl sm:text-3xl" />
            </div>

            <div className="relative min-w-0 flex-1">
              <h2 className="text-lg font-extrabold text-slate-900 sm:text-xl">
                البريد الإلكتروني
              </h2>

              <p className="mt-2 break-all text-sm leading-7 text-slate-600">
                {EMAIL}
              </p>

              <span className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-amber-700">
                أرسل لنا رسالة
                <FaArrowLeft className="transition-transform duration-300 group-hover:-translate-x-1" />
              </span>
            </div>
          </motion.a>
        </div>

        {/* الرسالة السفلية */}
        <motion.div
          variants={fade}
          className="relative mt-10 overflow-hidden rounded-3xl border border-emerald-100 bg-white/80 p-6 text-center backdrop-blur sm:mt-12 sm:p-8"
        >
          <div className="absolute right-0 top-0 h-full w-1.5 bg-gradient-to-b from-emerald-500 via-amber-300 to-emerald-600" />

          <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-600 text-white">
            <FaCode className="text-xl" />
          </div>

          <h3 className="text-lg font-extrabold text-slate-900 sm:text-xl">
            مستقبلك في البرمجة يبدأ بخطوة
          </h3>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-8 text-slate-600 sm:text-base">
            هدفنا نساعدك تختار المسار التعليمي المناسب وتبدأ رحلتك بخطوات
            واضحة.
            <span className="font-bold text-emerald-800">
              {" "}عهد أكاديمي.. نتعلم النهارده ونبني المستقبل.
            </span>
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default Contact;