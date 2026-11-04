import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  User,
  Users,
  Sparkles,
  X,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
} from "lucide-react";

/* رقم واتساب الأكاديمية اللي بيستقبل طلبات الاشتراك (عدّله) */
const ACADEMY_WHATSAPP = "201121360736";

/* ---------- ألوان هادئة ومريحة للعين (متناسقة مع البنفسجي الخفيف) ---------- */
const tones = {
  amber: {
    border: "border-amber-200/80",
    banner: "from-amber-100/60 to-amber-50/30",
    pill: "bg-white text-amber-900 shadow-xs",
    save: "bg-amber-50 text-amber-800 border border-amber-200/50",
    off: "bg-amber-100/70 text-amber-900",
    check: "bg-amber-100 text-amber-700",
    button: "bg-[#2A2566] text-white hover:bg-[#4F8A3C]",
  },
  lime: {
    border: "border-purple-200/80",
    banner: "from-purple-100/40 to-purple-50/20",
    pill: "bg-white text-purple-900 shadow-xs",
    save: "bg-purple-50 text-purple-800 border border-purple-200/50",
    off: "bg-purple-100/70 text-purple-900",
    check: "bg-purple-100 text-purple-700",
    button: "bg-[#2A2566] text-white hover:bg-[#4F8A3C]",
  },
  emerald: {
    border: "border-[#4F8A3C]/40",
    banner: "from-[#EAF3E3] to-[#F3EEDC]/40",
    pill: "bg-[#2F5D2A] text-white shadow-xs",
    save: "bg-[#EAF3E3] text-[#2F5D2A] border border-[#4F8A3C]/30",
    off: "bg-[#4F8A3C]/15 text-[#2F5D2A]",
    check: "bg-[#4F8A3C] text-white",
    button: "bg-[#4F8A3C] text-white hover:bg-[#2F5D2A]",
  },
};

/* ---------- بيانات الباقات ---------- */
const plans = {
  group: [
    {
      id: "g3",
      tone: "amber",
      months: "٣ أشهر",
      save: "1,500",
      courses: "1 كورس",
      sessions: "12 جلسة",
      price: 3500,
      old: "5,000",
      off: 30,
      features: [
        "١٢ جلسة جماعية مباشرة",
        "كورس كامل واحد",
        "تقارير تقدم أسبوعية",
        "الوصول إلى مواد التعلم",
      ],
    },
    {
      id: "g6",
      tone: "lime",
      months: "٦ أشهر",
      save: "3,250",
      courses: "2 كورسات",
      sessions: "24 جلسة",
      price: 6750,
      old: "10,000",
      off: 33,
      features: [
        "٢٤ جلسة جماعية مباشرة",
        "كورسان كاملان",
        "تقارير تقدم نصف شهرية",
        "الوصول إلى مواد التعلم",
        "شهادة إتمام عند الانتهاء",
      ],
    },
    {
      id: "g12",
      tone: "emerald",
      featured: true,
      months: "١٢ شهراً",
      save: "6,500",
      courses: "4 كورسات",
      sessions: "48 جلسة",
      price: 13500,
      old: "20,000",
      off: 33,
      features: [
        "٤٨ جلسة جماعية مباشرة",
        "٤ كورسات كاملة",
        "تقارير تقدم أسبوعية",
        "الوصول إلى جميع مواد التعلم",
        "شهادة إتمام عند الانتهاء",
        "دعم متميز وأولوية في الرد",
      ],
    },
  ],

  private: [
    {
      id: "p3",
      tone: "amber",
      months: "٣ أشهر",
      save: "2,000",
      courses: "1 كورس",
      sessions: "12 جلسة",
      price: 6000,
      old: "8,000",
      off: 25,
      features: [
        "١٢ جلسة فردية مباشرة",
        "مدرّب مخصص لطفلك",
        "مواعيد مرنة تناسبك",
        "تقارير تقدم أسبوعية",
      ],
    },
    {
      id: "p6",
      tone: "lime",
      months: "٦ أشهر",
      save: "4,500",
      courses: "2 كورسات",
      sessions: "24 جلسة",
      price: 11500,
      old: "16,000",
      off: 28,
      features: [
        "٢٤ جلسة فردية مباشرة",
        "مدرّب مخصص لطفلك",
        "مواعيد مرنة تناسبك",
        "تقارير تقدم أسبوعية",
        "شهادة إتمام عند الانتهاء",
      ],
    },
    {
      id: "p12",
      tone: "emerald",
      featured: true,
      months: "١٢ شهراً",
      save: "9,000",
      courses: "4 كورسات",
      sessions: "48 جلسة",
      price: 22000,
      old: "31,000",
      off: 29,
      features: [
        "٤٨ جلسة فردية مباشرة",
        "مدرّب مخصص لطفلك",
        "مواعيد مرنة تناسبك",
        "تقارير تقدم أسبوعية",
        "شهادة إتمام عند الانتهاء",
        "دعم متميز وأولوية في الرد",
      ],
    },
  ],
};

const tabs = [
  { id: "group", label: "الفصول الجماعية", icon: Users },
  { id: "private", label: "الفصول الخاصة", icon: User },
];

const TYPE_LABEL = { group: "الفصول الجماعية", private: "الفصول الخاصة" };

/* ---------- حركات دخول ناعمة وخفيفة ---------- */
const fade = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const gridWrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
};

/* ============================================================
   بورتال الاشتراك (3 خطوات): بياناتك ← الخطة ← التأكيد
   ============================================================ */
const COUNTRY_CODES = [
  { code: "+20", label: "EG" },
  { code: "+966", label: "SA" },
  { code: "+971", label: "AE" },
  { code: "+965", label: "KW" },
  { code: "+974", label: "QA" },
  { code: "+973", label: "BH" },
  { code: "+968", label: "OM" },
  { code: "+962", label: "JO" },
];

const AGES = Array.from({ length: 13 }, (_, i) => i + 5); // من 5 لـ 17
const ageLabel = (n) =>
  `${n.toLocaleString("ar-EG")} ${n <= 10 ? "سنوات" : "سنة"}`;

const STEPS = ["بياناتك", "الخطة", "التأكيد"];

const STEP_TEXT = {
  1: {
    title: "أدخل بياناتك للبدء",
    sub: "هنستخدم بياناتك للتواصل وإرسال تفاصيل الاشتراك.",
  },
  2: {
    title: "اختر الخطة المناسبة",
    sub: "يمكنك تغيير نوع الفصول أو المدة قبل التأكيد.",
  },
  3: {
    title: "راجع طلبك وأكّده",
    sub: "تأكد من البيانات، وسنتواصل معك على واتساب لإتمام الاشتراك.",
  },
};

const inputBase =
  "h-14 w-full rounded-full border bg-white px-5 text-[15px] text-[#2A2566] placeholder:text-slate-300 outline-none transition-colors focus:border-[#6D5BD0] focus:ring-2 focus:ring-[#6D5BD0]/25";

const Field = ({ label, htmlFor, error, children }) => (
  <div>
    <label htmlFor={htmlFor} className="mb-2 block text-sm font-bold text-[#2A2566]">
      {label}
    </label>
    {children}
    {error && <p className="mt-1.5 text-xs font-medium text-rose-600">{error}</p>}
  </div>
);

const StepIndicator = ({ step }) => (
  <ol className="flex items-center gap-3" aria-label="خطوات الاشتراك">
    {STEPS.map((label, i) => {
      const n = i + 1;
      const active = step === n;
      const done = step > n;

      return (
        <React.Fragment key={label}>
          <li className="flex shrink-0 items-center gap-2" aria-current={active ? "step" : undefined}>
            <span
              className={`grid h-[30px] w-[30px] place-items-center rounded-full border text-[13px] font-bold transition-colors duration-200 ${
                active
                  ? "border-[#6D5BD0] bg-[#6D5BD0] text-white"
                  : done
                  ? "border-violet-200 bg-violet-100 text-violet-700"
                  : "border-violet-100 bg-violet-50 text-violet-400"
              }`}
            >
              {done ? <Check size={15} strokeWidth={3} /> : n.toLocaleString("ar-EG")}
            </span>
            {active && <span className="text-sm font-bold text-[#2A2566]">{label}</span>}
          </li>
          {i < STEPS.length - 1 && <span aria-hidden className="h-px flex-1 bg-violet-100" />}
        </React.Fragment>
      );
    })}
  </ol>
);

const SummaryRow = ({ label, value, ltr = false }) => (
  <div className="flex items-start justify-between gap-4 py-2.5">
    <span className="text-sm font-medium text-slate-500">{label}</span>
    <span dir={ltr ? "ltr" : undefined} className="text-sm font-bold text-[#2A2566]">
      {value}
    </span>
  </div>
);

const SubscribeModal = ({ initialType, initialPlanId, onClose, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [sent, setSent] = useState(false);
  const [errors, setErrors] = useState({});
  const [form, setForm] = useState({ name: "", code: "+20", phone: "", email: "", age: "" });
  const [planType, setPlanType] = useState(initialType);
  const [planId, setPlanId] = useState(initialPlanId);

  const nameRef = useRef(null);
  const scrollRef = useRef(null);

  const plan = plans[planType].find((p) => p.id === planId) || plans[planType][0];
  const digits = form.phone.replace(/\D/g, "").replace(/^0+/, "");
  const fullPhone = `${form.code}${digits}`;

  /* منع تمرير الصفحة + Esc للإغلاق + فوكس على أول حقل */
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    nameRef.current?.focus();
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  /* رجّع المحتوى لأوله عند تغيير الخطوة */
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [step, sent]);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: undefined }));
  };

  const validate = () => {
    const e = {};
    if (form.name.trim().length < 3) e.name = "اكتب اسم الطالب بالكامل";
    if (digits.length < 8 || digits.length > 12) e.phone = "أدخل رقم واتساب صحيحًا";
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "أدخل بريدًا إلكترونيًا صحيحًا";
    if (!form.age) e.age = "اختر عمر الطالب";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (step === 1 && !validate()) return;
    setStep((s) => Math.min(3, s + 1));
  };
  const back = () => setStep((s) => Math.max(1, s - 1));

  const switchType = (type) => {
    if (type === planType) return;
    const idx = Math.max(0, plans[planType].findIndex((p) => p.id === planId));
    setPlanType(type);
    setPlanId(plans[type][idx].id);
  };

  const confirm = () => {
    const payload = {
      name: form.name.trim(),
      age: Number(form.age),
      phone: fullPhone,
      email: form.email.trim(),
      planType,
      planId: plan.id,
      planMonths: plan.months,
      price: plan.price,
    };

    const text = [
      "مرحبًا عهد أكاديمي،",
      "أرغب في الاشتراك:",
      `• اسم الطالب: ${payload.name}`,
      `• العمر: ${ageLabel(payload.age)}`,
      `• رقم الواتساب: ${payload.phone}`,
      `• البريد الإلكتروني: ${payload.email}`,
      `• الخطة: ${TYPE_LABEL[planType]} — ${plan.months} (EGP ${plan.price.toLocaleString("en-US")})`,
    ].join("\n");

    onSubmit?.(payload);
    window.open(
      `https://wa.me/${ACADEMY_WHATSAPP}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
    setSent(true);
  };

  const primaryBtn =
    "flex h-14 flex-1 items-center justify-center gap-2 rounded-full bg-[#6D5BD0] px-6 text-base font-bold text-white transition-colors duration-200 hover:bg-[#5B4AB9]";
  const ghostBtn =
    "flex h-14 items-center justify-center gap-1.5 rounded-full border border-violet-200 bg-white px-6 text-sm font-bold text-[#6D5BD0] transition-colors duration-200 hover:bg-violet-50";

  const content = (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label="الاشتراك"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* الخلفية */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#1B1745]/60 backdrop-blur-sm"
      />

      {/* النافذة */}
      <motion.div
        ref={scrollRef}
        initial={{ opacity: 0, scale: 0.97, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 12 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="relative z-10 max-h-[92svh] w-full max-w-[720px] overflow-y-auto rounded-[32px] bg-white p-6 shadow-2xl sm:p-8"
      >
        {/* زر الإغلاق */}
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="grid h-9 w-9 place-items-center rounded-full text-slate-500 transition-colors hover:bg-violet-50 hover:text-[#2A2566]"
        >
          <X size={20} strokeWidth={2.2} />
        </button>

        {sent ? (
          /* ---------- شاشة النجاح ---------- */
          <div className="flex flex-col items-center px-2 pb-2 pt-6 text-center">
            <span className="grid h-16 w-16 place-items-center rounded-full bg-violet-100 text-[#6D5BD0]">
              <Check size={32} strokeWidth={3} />
            </span>
            <h3 className="mt-5 text-2xl font-extrabold text-[#2A2566]">تم تجهيز طلبك!</h3>
            <p className="mt-2 max-w-md text-[15px] leading-loose text-slate-500">
              فتحنا لك واتساب برسالة جاهزة بكل بياناتك. أرسلها لنا، وسنتواصل معك
              قريبًا لتأكيد الاشتراك وتحديد موعد الجلسة الأولى.
            </p>
            <button type="button" onClick={onClose} className={`${primaryBtn} mt-7 w-full flex-none`}>
              إغلاق
            </button>
          </div>
        ) : (
          <>
            {/* مؤشر الخطوات */}
            <div className="mt-3">
              <StepIndicator step={step} />
            </div>

            <h3 className="mt-7 text-2xl font-extrabold text-[#2A2566]">{STEP_TEXT[step].title}</h3>
            <p className="mt-1.5 text-[15px] font-medium text-slate-500">{STEP_TEXT[step].sub}</p>

            <motion.div
              key={step}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="mt-6"
            >
              {/* ---------- الخطوة 1: بياناتك ---------- */}
              {step === 1 && (
                <form
                  noValidate
                  onSubmit={(e) => {
                    e.preventDefault();
                    next();
                  }}
                >
                  <div className="grid gap-x-5 gap-y-5 sm:grid-cols-2">
                    <Field label="اسم الطالب" htmlFor="sub-name" error={errors.name}>
                      <input
                        id="sub-name"
                        ref={nameRef}
                        type="text"
                        autoComplete="name"
                        placeholder="الاسم بالكامل"
                        value={form.name}
                        onChange={set("name")}
                        className={`${inputBase} ${errors.name ? "border-rose-300" : "border-violet-200"}`}
                      />
                    </Field>

                    <Field label="رقم الواتساب" htmlFor="sub-phone" error={errors.phone}>
                      <div
                        dir="ltr"
                        className={`flex h-14 items-center rounded-full border bg-white transition-colors focus-within:border-[#6D5BD0] focus-within:ring-2 focus-within:ring-[#6D5BD0]/25 ${
                          errors.phone ? "border-rose-300" : "border-violet-200"
                        }`}
                      >
                        <span className="relative flex h-full shrink-0 items-center">
                          <select
                            aria-label="كود الدولة"
                            value={form.code}
                            onChange={set("code")}
                            className="h-full cursor-pointer appearance-none bg-transparent pe-7 ps-5 text-sm font-bold text-[#2A2566] outline-none"
                          >
                            {COUNTRY_CODES.map((c) => (
                              <option key={c.code} value={c.code}>
                                {c.label} {c.code}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={15}
                            className="pointer-events-none absolute right-2.5 text-slate-400"
                          />
                        </span>
                        <span aria-hidden className="h-6 w-px bg-violet-100" />
                        <input
                          id="sub-phone"
                          type="tel"
                          inputMode="numeric"
                          autoComplete="tel-national"
                          placeholder="0000000000"
                          value={form.phone}
                          onChange={set("phone")}
                          className="h-full min-w-0 flex-1 bg-transparent px-4 text-[15px] text-[#2A2566] outline-none placeholder:text-slate-300"
                        />
                      </div>
                    </Field>

                    <Field label="البريد الإلكتروني" htmlFor="sub-email" error={errors.email}>
                      <input
                        id="sub-email"
                        type="email"
                        autoComplete="email"
                        dir="ltr"
                        placeholder="example@mail.com"
                        value={form.email}
                        onChange={set("email")}
                        className={`${inputBase} text-start ${errors.email ? "border-rose-300" : "border-violet-200"}`}
                      />
                    </Field>

                    <Field label="العمر" htmlFor="sub-age" error={errors.age}>
                      <div className="relative">
                        <select
                          id="sub-age"
                          value={form.age}
                          onChange={set("age")}
                          className={`${inputBase} cursor-pointer appearance-none pe-12 ${
                            errors.age ? "border-rose-300" : "border-violet-200"
                          } ${form.age ? "" : "text-slate-300"}`}
                        >
                          <option value="" disabled>
                            اختر العمر
                          </option>
                          {AGES.map((n) => (
                            <option key={n} value={n} className="text-[#2A2566]">
                              {ageLabel(n)}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          size={18}
                          className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-slate-400"
                        />
                      </div>
                    </Field>
                  </div>

                  <div className="mt-8 flex">
                    <button type="submit" className={primaryBtn}>
                      التالي — اختر الخطة
                    </button>
                  </div>
                </form>
              )}

              {/* ---------- الخطوة 2: الخطة ---------- */}
              {step === 2 && (
                <div>
                  <div className="flex w-fit gap-1 rounded-full border border-violet-100 bg-violet-50/60 p-1">
                    {tabs.map(({ id, label, icon: Icon }) => (
                      <button
                        key={id}
                        type="button"
                        onClick={() => switchType(id)}
                        className={`flex items-center gap-2 rounded-full px-4 py-2 text-sm font-bold transition-colors duration-200 ${
                          planType === id
                            ? "bg-[#6D5BD0] text-white"
                            : "text-slate-500 hover:text-[#2A2566]"
                        }`}
                      >
                        <Icon size={15} />
                        {label}
                      </button>
                    ))}
                  </div>

                  <div role="radiogroup" aria-label="اختيار الخطة" className="mt-5 grid gap-3">
                    {plans[planType].map((p) => {
                      const selected = p.id === plan.id;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          onClick={() => setPlanId(p.id)}
                          className={`flex items-center gap-4 rounded-2xl border-2 p-4 text-start transition-colors duration-200 ${
                            selected
                              ? "border-[#6D5BD0] bg-violet-50/70"
                              : "border-violet-100 bg-white hover:border-violet-300"
                          }`}
                        >
                          <span
                            className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 transition-colors ${
                              selected
                                ? "border-[#6D5BD0] bg-[#6D5BD0] text-white"
                                : "border-violet-200 text-transparent"
                            }`}
                          >
                            <Check size={13} strokeWidth={3.5} />
                          </span>

                          <span className="min-w-0 flex-1">
                            <span className="flex flex-wrap items-center gap-2">
                              <span className="text-base font-extrabold text-[#2A2566]">{p.months}</span>
                              {p.featured && (
                                <span className="inline-flex items-center gap-1 rounded-full bg-violet-100 px-2.5 py-0.5 text-[11px] font-bold text-violet-700">
                                  <Sparkles size={11} />
                                  الأكثر طلباً
                                </span>
                              )}
                            </span>
                            <span className="mt-0.5 block text-[13px] font-medium text-slate-500">
                              {p.sessions} · {p.courses}
                            </span>
                          </span>

                          <span className="shrink-0 text-end">
                            <span dir="ltr" className="block text-lg font-black text-[#2A2566]">
                              EGP {p.price.toLocaleString("en-US")}
                            </span>
                            <span dir="ltr" className="block text-xs text-slate-400 line-through">
                              EGP {p.old}
                            </span>
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                    <button type="button" onClick={back} className={ghostBtn}>
                      <ChevronRight size={17} />
                      السابق
                    </button>
                    <button type="button" onClick={next} className={primaryBtn}>
                      التالي — المراجعة والتأكيد
                    </button>
                  </div>
                </div>
              )}

              {/* ---------- الخطوة 3: التأكيد ---------- */}
              {step === 3 && (
                <div>
                  <div className="divide-y divide-violet-100 rounded-2xl border border-violet-100 px-5">
                    <SummaryRow label="اسم الطالب" value={form.name.trim()} />
                    <SummaryRow label="العمر" value={ageLabel(Number(form.age))} />
                    <SummaryRow label="رقم الواتساب" value={fullPhone} ltr />
                    <SummaryRow label="البريد الإلكتروني" value={form.email.trim()} ltr />
                  </div>

                  <div className="mt-4 rounded-2xl bg-violet-50/70 p-5">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-sm font-medium text-slate-500">{TYPE_LABEL[planType]}</p>
                        <p className="mt-0.5 text-lg font-extrabold text-[#2A2566]">{plan.months}</p>
                        <p className="mt-0.5 text-[13px] font-medium text-slate-500">
                          {plan.sessions} · {plan.courses}
                        </p>
                      </div>
                      <div className="text-end">
                        <p dir="ltr" className="text-2xl font-black text-[#2A2566]">
                          EGP {plan.price.toLocaleString("en-US")}
                        </p>
                        <p dir="ltr" className="text-xs font-bold text-violet-700">
                          وفّر EGP {plan.save}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 border-t border-dashed border-violet-200 pt-3 text-xs font-medium text-slate-500">
                      الدفع مرة واحدة مقدماً عند بدء الخطة
                    </p>
                  </div>

                  <div className="mt-8 flex flex-col-reverse gap-3 sm:flex-row">
                    <button type="button" onClick={back} className={ghostBtn}>
                      <ChevronRight size={17} />
                      السابق
                    </button>
                    <button type="button" onClick={confirm} className={primaryBtn}>
                      <MessageCircle size={18} />
                      تأكيد وإرسال عبر واتساب
                    </button>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </motion.div>
    </div>
  );

  return createPortal(content, document.body);
};

/* ---------- كارت الباقة ---------- */
const PlanCard = ({ plan, onSubscribe }) => {
  const f = plan.featured;
  const t = tones[plan.tone];

  return (
    <motion.article
      variants={fade}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      className={`relative flex flex-col overflow-hidden rounded-[32px] border-2 bg-white shadow-md shadow-[#2A2566]/5 transition-all ${t.border} ${
        f ? "lg:-my-3 ring-2 ring-[#4F8A3C]/30" : ""
      }`}
    >
      {/* الهيدر الملوّن بشكل هادئ */}
      <div className={`relative overflow-hidden bg-gradient-to-b ${t.banner} px-6 pb-8 pt-14`}>
        <span aria-hidden className="absolute -start-6 -top-6 h-28 w-28 rounded-full bg-white/40 blur-sm" />
        <span aria-hidden className="absolute -bottom-8 -end-4 h-24 w-24 rounded-full bg-white/30 blur-sm" />

        <span className={`absolute right-5 top-5 z-10 rounded-full px-3.5 py-1 text-xs font-bold ${t.pill}`}>
          {plan.months}
        </span>

        {f && (
          <span className="absolute left-5 top-5 z-10 inline-flex items-center gap-1 rounded-full bg-[#4F8A3C] px-3 py-1 text-xs font-bold text-white shadow-xs">
            <Sparkles size={12} />
            الأكثر طلباً
          </span>
        )}

        <div className="relative z-10">
          <p className="flex items-center gap-2.5 text-xs font-bold text-[#7A6A55]">
            <span>{plan.sessions}</span>
            <span className="h-1 w-1 rounded-full bg-[#7A6A55]/40" />
            <span>{plan.courses}</span>
          </p>

          <p className="mt-3 text-3xl font-black text-[#2A2566] sm:text-4xl">
            <span dir="ltr" className="inline-block">
              EGP {plan.price.toLocaleString("en-US")}
            </span>
          </p>

          <div className="mt-2.5 flex items-center gap-2.5">
            <span dir="ltr" className="text-sm text-slate-400 line-through">
              EGP {plan.old}
            </span>
            <span dir="ltr" className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${t.off}`}>
              -{plan.off}%
            </span>
          </div>
        </div>
      </div>

      {/* محتوى الكارت */}
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <span className={`w-fit rounded-full px-3.5 py-1 text-xs font-bold ${t.save}`}>
          وفّر <span dir="ltr">EGP {plan.save}</span>
        </span>

        <p className="mt-3 text-xs font-medium text-[#7A6A55]">
          الدفع مرة واحدة مقدماً عند بدء الخطة
        </p>

        <div className="my-5 h-0 border-t border-dashed border-purple-100" />

        <ul className="flex-1 space-y-3.5">
          {plan.features.map((text) => (
            <li key={text} className="flex items-start gap-3">
              <span className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${t.check}`}>
                <Check size={12} strokeWidth={3} />
              </span>
              <span className="text-sm font-medium leading-relaxed text-[#3B3226]">{text}</span>
            </li>
          ))}
        </ul>

        {/* زر التسجيل — بيفتح بورتال الاشتراك */}
        <button
          type="button"
          onClick={() => onSubscribe(plan)}
          className={`mt-7 w-full rounded-2xl px-4 py-3 text-sm font-bold transition-all duration-300 shadow-xs ${t.button}`}
        >
          سجّل طفلك الآن
        </button>
      </div>
    </motion.article>
  );
};

/* ---------- القسم الرئيسي ----------
   onSubmit (اختياري): دالة بتستقبل بيانات الطلب لو عايز تبعتها لـ API */
const Pricing = ({ onSubmit }) => {
  const [tab, setTab] = useState("group");
  const [modal, setModal] = useState(null); // { type, planId }

  const closeModal = React.useCallback(() => setModal(null), []);

  return (
    <section
      id="pricing"
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-white via-purple-50/40 to-white px-4 py-16 md:py-24"
    >
      {/* خلفية تزيينية ناعمة ومريحة للعين بألوان أبيض وبنفسجي خفيف */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <span className="absolute -top-32 left-1/4 h-96 w-96 rounded-full bg-purple-100/50 opacity-60 blur-3xl" />
        <span className="absolute top-1/2 right-10 h-80 w-80 rounded-full bg-indigo-100/40 opacity-50 blur-3xl" />
        <span className="absolute -bottom-24 left-10 h-80 w-80 rounded-full bg-purple-100/40 opacity-50 blur-3xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* شارة العنوان */}
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          <div className="inline-flex items-center gap-1.5 rounded-full border border-purple-200 bg-white px-4 py-1.5 shadow-xs">
            <Sparkles className="h-4 w-4 text-[#6D5BD0]" aria-hidden />
            <span className="text-xs font-bold tracking-wide text-[#2A2566]">
              استثمار ذكي لمستقبل طفلك
            </span>
          </div>

          <h2 className="mt-4 text-3xl font-black tracking-tight text-[#2A2566] sm:text-4xl lg:text-5xl">
            باقاتنا{" "}
            <span className="relative inline-block text-[#6D5BD0]">
              <span className="relative z-10">وأسعارنا</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-purple-200/50 md:bottom-2 md:h-4"
              />
            </span>
          </h2>

          <p className="mt-3 text-base font-medium text-[#7A6A55] sm:text-lg">
            اختر نوع الفصول والمدة المناسبة لشغف طفلك، وابدأ معه رحلة الإبداع.
          </p>
        </motion.div>

        {/* التبديل بين الفصول الجماعية والخاصة */}
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.5 }}
          className="mx-auto mt-8 flex w-fit gap-1.5 rounded-full border border-purple-200/70 bg-white p-1.5 shadow-xs"
        >
          {tabs.map(({ id, label, icon: Icon }) => {
            const active = tab === id;

            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-bold transition-all duration-300 ${
                  active
                    ? "bg-[#2A2566] text-white shadow-xs"
                    : "text-[#7A6A55] hover:bg-purple-50 hover:text-[#2A2566]"
                }`}
              >
                <Icon size={16} />
                {label}
              </button>
            );
          })}
        </motion.div>

        {/* شبكة الكروت */}
        <motion.div
          key={tab}
          variants={gridWrap}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          className="mx-auto mt-12 grid max-w-6xl gap-6 md:mt-14 lg:grid-cols-3 lg:py-3"
        >
          {plans[tab].map((plan) => (
            <PlanCard
              key={plan.id}
              plan={plan}
              onSubscribe={(p) => setModal({ type: tab, planId: p.id })}
            />
          ))}
        </motion.div>
      </div>

      {/* بورتال الاشتراك */}
      <AnimatePresence>
        {modal && (
          <SubscribeModal
            key="subscribe-modal"
            initialType={modal.type}
            initialPlanId={modal.planId}
            onClose={closeModal}
            onSubmit={onSubmit}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Pricing;