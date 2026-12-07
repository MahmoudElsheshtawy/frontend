import React, { useState, useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  User,
  Route,
  Send,
  Puzzle,
  Code2,
  Palette,
  Globe,
  Gamepad2,
  Smartphone,
  BarChart3,
  HelpCircle,
  Flag,
  Rocket,
} from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const FONT = "'Cairo', sans-serif";
const EASE = [0.25, 0.1, 0.25, 1];
const NAV_HEIGHT = 72; // ارتفاع النافبار الثابت
const WHATSAPP_NUMBER = "201121360736"; // رقم استقبال الطلبات (صيغة دولية)

/* =====================================================
   بيانات الموديل
===================================================== */

/* لون كل خطوة */
const C = {
  purple: "#4B2D8F", // الخطوة 1
  send: "#16A34A", // الخطوة 3
};

const STAGES = [
  {
    id: "foundation",
    num: "المرحلة الأولى",
    short: "التأسيس",
    title: "مرحلة التأسيس",
    color: "#D97706",
    icon: Flag,
    tracks: [
      { id: "scratch", name: "كورس المبدعين", en: "Scratch", age: "5 - 10 سنوات", icon: Puzzle, color: "#8A5CF5", bg: "#F1EAFE" },
      { id: "python", name: "كورس بايثون", en: "Python", age: "12 - 15 سنة", icon: Code2, color: "#3C8DD9", bg: "#E6F2FD" },
      { id: "art", name: "كورس الفن الرقمي", en: "Digital Art", age: "7 - 15 سنة", icon: Palette, color: "#E64B9A", bg: "#FFE9F3" },
    ],
  },
  {
    id: "specialized",
    num: "المرحلة الثانية",
    short: "المسارات المتخصصة",
    title: "المسارات المتخصصة",
    color: "#0E86C8",
    icon: Rocket,
    tracks: [
      { id: "web", name: "مسار تطوير الويب", en: "Web Development", age: "12 - 15 سنة", icon: Globe, color: "#E44D26", bg: "#FFEDE8" },
      { id: "games", name: "مسار تطوير الألعاب", en: "Game Development", age: "12 - 17 سنة", icon: Gamepad2, color: "#7545D5", bg: "#F1EAFE" },
      { id: "mobile", name: "مسار تطوير التطبيقات", en: "Mobile Development", age: "12 - 17 سنة", icon: Smartphone, color: "#0E9FD8", bg: "#E4F6FD" },
      { id: "data", name: "مسار تحليل البيانات", en: "Data Analysis", age: "12 - 17 سنة", icon: BarChart3, color: "#25A765", bg: "#E5F7EE" },
    ],
  },
];

const UNSURE = {
  id: "unsure",
  name: "لسه مش متأكد — محتاج استشارة",
  en: "محتاج استشارة",
  age: "هنساعدك تختار المناسب",
  icon: HelpCircle,
  color: "#6B6880",
  bg: "#F1EFF5",
};

const AGES = Array.from({ length: 13 }, (_, i) => i + 5); // 5 → 17

const STEPS = [
  { label: "بياناتك", icon: User },
  { label: "اختر المسار", icon: Route },
  { label: "الإرسال", icon: Send },
];

/* ---------- أدوات ---------- */
const toLatinDigits = (v) => v.replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d));

// علم الدولة من كود الدولة (من غير ما نكتب إيموجي في الملف)
const flag = (iso) =>
  String.fromCodePoint(...[...iso].map((ch) => 0x1f1e6 + ch.charCodeAt(0) - 65));

/* الدول المدعومة: مصر + الخليج + أوروبا
   min/max = عدد أرقام الموبايل من غير كود الدولة ومن غير الصفر */
const COUNTRIES = [
  { iso: "EG", group: "مصر", name: "مصر", dial: "20", min: 10, max: 10, re: /^1[0125]\d{8}$/, ph: "1012345678" },

  { iso: "SA", group: "الخليج العربي", name: "السعودية", dial: "966", min: 9, max: 9, ph: "512345678" },
  { iso: "AE", group: "الخليج العربي", name: "الإمارات", dial: "971", min: 9, max: 9, ph: "501234567" },
  { iso: "KW", group: "الخليج العربي", name: "الكويت", dial: "965", min: 8, max: 8, ph: "51234567" },
  { iso: "QA", group: "الخليج العربي", name: "قطر", dial: "974", min: 8, max: 8, ph: "33123456" },
  { iso: "BH", group: "الخليج العربي", name: "البحرين", dial: "973", min: 8, max: 8, ph: "36001234" },
  { iso: "OM", group: "الخليج العربي", name: "عُمان", dial: "968", min: 8, max: 8, ph: "92123456" },
  { iso: "JO", group: "الخليج العربي", name: "الأردن", dial: "962", min: 9, max: 9, ph: "790000000" },
  { iso: "LB", group: "الخليج العربي", name: "لبنان", dial: "961", min: 7, max: 8, ph: "12345678" },
  { iso: "SY", group: "الخليج العربي", name: "سوريا", dial: "963", min: 9, max: 9, ph: "944444444" },
  { iso: "IQ", group: "الخليج العربي", name: "العراق", dial: "964", min: 10, max: 10, ph: "7701234567" },
  { iso: "PS", group: "الخليج العربي", name: "فلسطين", dial: "970", min: 9, max: 9, ph: "597123456" },
  { iso: "YE", group: "الخليج العربي", name: "اليمن", dial: "967", min: 9, max: 9, ph: "712345678" },
  { iso: "LY", group: "افريقا", name: "ليبيا", dial: "218", min: 9, max: 10, ph: "912345678" },
  { iso: "SD", group: "افريقا", name: "السودان", dial: "249", min: 9, max: 9, ph: "912345678" },
  { iso: "SS", group: "افريقا", name: "جنوب السودان", dial: "211", min: 9, max: 9, ph: "912345678" },
  { iso: "TN", group: "افريقا", name: "تونس", dial: "216", min: 8, max: 8, ph: "21234567" },
  { iso: "DZ", group: "افريقا", name: "الجزائر", dial: "213", min: 9, max: 9, ph: "123456789" },
  { iso: "MA", group: "افريقا", name: "المغرب", dial: "212", min: 9, max: 9, ph: "123456789" },
  { iso: "MR", group: "افريقا", name: "موريتانيا", dial: "222", min: 8, max: 8, ph: "22345678" },
  { iso: "SO", group: "افريقا", name: "الصومال", dial: "252", min: 7, max: 9, ph: "612345678" },
  { iso: "DJ", group: "افريقا", name: "جيبوتي", dial: "253", min: 8, max: 8, ph: "77123456" },
  { iso: "KM", group: "افريقا", name: "جزر القمر", dial: "269", min: 7, max: 7, ph: "3212345" },
  
  
];

const GROUPS = ["مصر", "الخليج العربي", "افريقا"];
    

// يرجّع الرقم من غير كود الدولة ومن غير الصفر الأول
const cleanPhone = (v, c) => {
  let d = toLatinDigits(v).replace(/\D/g, "");
  if (d.startsWith(`00${c.dial}`)) d = d.slice(2 + c.dial.length);
  else if (d.startsWith(c.dial) && d.length > c.max) d = d.slice(c.dial.length);
  if (d.startsWith("0")) d = d.slice(1);
  return d;
};

const isValidPhone = (n, c) => (c.re ? c.re.test(n) : n.length >= c.min && n.length <= c.max);

const initial = { childName: "", age: "", parentName: "", phone: "", country: "EG" };

/* ---------- الحقول ---------- */
const tileClass = (error) =>
  `block h-[64px] w-full rounded-2xl border-2 px-4 pt-2 text-start transition-colors duration-200 focus-within:bg-white focus-within:border-[color:var(--a)] ${
    error ? "border-[#E64B4B] bg-white" : "border-transparent bg-[#F3EFFB]"
  }`;

const tileLabel = "block text-[11px] font-extrabold leading-none";

const tileInput =
  "mt-1.5 h-7 w-full bg-transparent text-[15px] font-bold text-[#2B2540] outline-none placeholder:font-medium placeholder:text-[#B5AECB]";

const Field = ({ error, children }) => (
  <div className="min-w-0">
    {children}
    <AnimatePresence>
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          className="mt-1 text-xs font-bold text-[#E64B4B]"
        >
          {error}
        </motion.p>
      )}
    </AnimatePresence>
  </div>
);

/* ---------- قايمة العمر (بأنيميشن دخول وخروج) ---------- */
const AgeSelect = ({ value, onChange, error, open, setOpen }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [open, setOpen]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-haspopup="listbox"
        aria-expanded={open}
        className={`${tileClass(error)} ${open ? "!border-[color:var(--a)] !bg-white" : ""}`}
      >
        <span className={tileLabel} style={{ color: "var(--a)" }}>
          عمر الطفل
        </span>
        <span className="mt-1.5 flex h-7 items-center justify-between">
          <span className={`text-[15px] font-bold ${value ? "text-[#2B2540]" : "font-medium text-[#B5AECB]"}`}>
            {value ? `${value} سنة` : "اختر العمر"}
          </span>
          <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-[#9A94AE]">
            <ChevronDown size={18} />
          </motion.span>
        </span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.94 }}
            transition={{ duration: 0.18, ease: EASE }}
            style={{ transformOrigin: "bottom center" }}
            className="absolute inset-x-0 bottom-full z-30 mb-2 rounded-2xl border border-[#E4DCF3] bg-white p-3 shadow-[0_20px_40px_-16px_rgba(45,20,105,0.45)]"
          >
            <p className="mb-2 text-[11px] font-extrabold text-[#9A94AE]">اختر عمر الطفل</p>
            <div className="grid grid-cols-5 gap-1.5">
              {AGES.map((a) => {
                const active = String(a) === String(value);
                return (
                  <button
                    key={a}
                    type="button"
                    role="option"
                    aria-selected={active}
                    onClick={() => {
                      onChange(String(a));
                      setOpen(false);
                    }}
                    className={`grid h-9 place-items-center rounded-xl text-sm font-black transition-colors ${
                      active ? "text-white" : "bg-[#F3EFFB] text-[#2D1469] hover:bg-[#E7DEF8]"
                    }`}
                    style={active ? { backgroundColor: "var(--a)" } : undefined}
                  >
                    {a}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ---------- حقل الواتساب مع اختيار الدولة ---------- */
const PhoneField = ({ phone, country, onPhone, onCountry, error, open, setOpen }) => {
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", handler);
    return () => document.removeEventListener("pointerdown", handler);
  }, [open, setOpen]);

  return (
    <div ref={ref} className="relative">
      <div className={`${tileClass(error)} ${open ? "!border-[color:var(--a)] !bg-white" : ""}`}>
        <span className={tileLabel} style={{ color: "var(--a)" }}>
          رقم الواتساب
        </span>
        <span dir="ltr" className="mt-1.5 flex h-7 items-center gap-2">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-label="اختر الدولة"
            className="flex h-7 shrink-0 items-center gap-1.5 border-r border-[#D9CEF0] pr-2 text-sm font-black text-[#2D1469]"
          >
            <span className="text-base leading-none">{flag(country.iso)}</span>
            <span>+{country.dial}</span>
            <motion.span animate={{ rotate: open ? 180 : 0 }} transition={{ duration: 0.2 }} className="text-[#9A94AE]">
              <ChevronDown size={14} />
            </motion.span>
          </button>
          <input
            type="tel"
            inputMode="tel"
            value={phone}
            onChange={onPhone}
            placeholder={country.ph}
            className="h-7 min-w-0 flex-1 bg-transparent text-[15px] font-bold text-[#2B2540] outline-none placeholder:font-medium placeholder:text-[#B5AECB]"
          />
        </span>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            role="listbox"
            initial={{ opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.96 }}
            transition={{ duration: 0.18, ease: EASE }}
            style={{ transformOrigin: "top center" }}
            className="absolute inset-x-0 top-full z-30 mt-2 max-h-[220px] overflow-y-auto overscroll-contain rounded-2xl border border-[#E4DCF3] bg-white p-2 shadow-[0_20px_40px_-16px_rgba(45,20,105,0.45)]"
          >
            {GROUPS.map((g) => (
              <div key={g}>
                <p className="px-2 pb-1 pt-2 text-[11px] font-extrabold text-[#9A94AE]">{g}</p>
                {COUNTRIES.filter((c) => c.group === g).map((c) => {
                  const active = c.iso === country.iso;
                  return (
                    <button
                      key={c.iso}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        onCountry(c.iso);
                        setOpen(false);
                      }}
                      className={`flex w-full items-center gap-2.5 rounded-xl px-2.5 py-2 text-start text-[13px] font-extrabold transition-colors ${
                        active ? "text-white" : "text-[#2D1469] hover:bg-[#F3EFFB]"
                      }`}
                      style={active ? { backgroundColor: "var(--a)" } : undefined}
                    >
                      <span className="text-base leading-none">{flag(c.iso)}</span>
                      <span className="min-w-0 flex-1 truncate">{c.name}</span>
                      <span dir="ltr" className={`shrink-0 ${active ? "text-white/90" : "text-[#7B7592]"}`}>
                        +{c.dial}
                      </span>
                    </button>
                  );
                })}
              </div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ---------- شريط الخطوات ---------- */
const Stepper = ({ step, colors }) => (
  <ol className="flex items-center">
    {STEPS.map((s, i) => {
      const n = i + 1;
      const done = step > n;
      const active = step === n;
      const Icon = s.icon;
      const c = colors[i];
      return (
        <React.Fragment key={s.label}>
          <li className="flex shrink-0 items-center gap-2">
            <motion.span
              initial={false}
              animate={{
                backgroundColor: done || active ? c : "#FFFFFF",
                color: done || active ? "#FFFFFF" : "#A79FC0",
                scale: active ? 1.08 : 1,
                boxShadow: active
                  ? `0 0 0 4px ${c}33, 0 8px 16px -8px ${c}`
                  : "0 0 0 2px #E4DCF3, 0 0 0 0 #00000000",
              }}
              transition={{ duration: 0.35, ease: EASE }}
              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-10 sm:w-10 sm:rounded-[14px]"
            >
              {done ? <Check size={19} strokeWidth={3.4} /> : <Icon size={18} strokeWidth={2.4} />}
            </motion.span>

            <motion.span
              initial={false}
              animate={{ color: active || done ? c : "#9A94AE" }}
              transition={{ duration: 0.35 }}
              className={`whitespace-nowrap text-[12px] font-extrabold sm:text-[13px] ${
                active ? "block" : "hidden sm:block"
              }`}
            >
              {s.label}
            </motion.span>
          </li>

          {i < STEPS.length - 1 && (
            <li aria-hidden className="relative mx-2 h-1.5 min-w-[12px] flex-1 overflow-hidden rounded-full bg-[#E4DCF3] sm:mx-3">
              <motion.span
                className="absolute right-0 top-0 h-full rounded-full"
                initial={false}
                animate={{ width: done ? "100%" : "0%", backgroundColor: colors[i + 1] }}
                transition={{ duration: 0.45, ease: EASE }}
              />
            </li>
          )}
        </React.Fragment>
      );
    })}
  </ol>
);

/* ---------- كارت مسار (تشيك بوكس) ---------- */
const TrackRow = ({ track, selected, onSelect, color, dashed = false }) => {
  const Icon = track.icon;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={selected}
      onClick={() => onSelect(track)}
      className={`flex min-h-[58px] w-full items-center gap-2.5 rounded-2xl border-2 px-3 py-2 text-start transition-all duration-200 ${
        dashed && !selected ? "border-dashed" : ""
      } ${selected ? "" : "hover:border-[#CBBBEA]"}`}
      style={{
        borderColor: selected ? color : "#E4DCF3",
        backgroundColor: selected ? `${color}12` : "#FFFFFF",
      }}
    >
      <span
        className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border-2 transition-all duration-200"
        style={{
          borderColor: selected ? color : "#CFC5E6",
          backgroundColor: selected ? color : "#FFFFFF",
        }}
      >
        <Check size={14} strokeWidth={4} className={selected ? "text-white" : "text-transparent"} />
      </span>

      <span
        className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
        style={{ backgroundColor: track.bg, color: track.color }}
      >
        <Icon size={19} strokeWidth={2.2} />
      </span>

      <span className="min-w-0 flex-1">
        <span className="block text-[13px] font-black leading-[1.35] text-[#2D1469]">{track.name}</span>
        <span className="mt-0.5 block text-[11px] font-bold leading-[1.4] text-[#7B7592]">
          {track.age || track.en}
        </span>
      </span>
    </button>
  );
};

const Title = ({ children, sub }) => (
  <div className="mb-4">
    <h3 className="text-lg font-black text-[#2D1469] sm:text-[22px]">{children}</h3>
    <p className="mt-0.5 text-[13px] font-semibold text-[#6B6880]">{sub}</p>
  </div>
);

const InfoTile = ({ label, value, ltr }) => (
  <div className="min-w-0 rounded-2xl bg-[#F3EFFB] px-4 py-2.5">
    <span className="block text-[11px] font-bold text-[#7B7592]">{label}</span>
    <span dir={ltr ? "ltr" : undefined} className="mt-0.5 block truncate text-start text-sm font-black text-[#2D1469]">
      {value}
    </span>
  </div>
);

/* =====================================================
   موديل التسجيل (جوه نفس الملف)
===================================================== */
const RegistrationModal = ({ onClose }) => {
  const [step, setStep] = useState(1);
  const [dir, setDir] = useState(1);
  const [form, setForm] = useState(initial);
  const [errors, setErrors] = useState({});
  const [stageId, setStageId] = useState("foundation");
  const [track, setTrack] = useState(null);
  const [trackError, setTrackError] = useState("");
  const [ageOpen, setAgeOpen] = useState(false);
  const [countryOpen, setCountryOpen] = useState(false);
  const firstRef = useRef(null);
  const ageOpenRef = useRef(false);
  ageOpenRef.current = ageOpen;
  const countryOpenRef = useRef(false);
  countryOpenRef.current = countryOpen;

  const country = COUNTRIES.find((c) => c.iso === form.country) || COUNTRIES[0];

  // فتح قايمة بيقفل التانية
  const toggleAge = (v) => {
    setAgeOpen(v);
    if (v) setCountryOpen(false);
  };
  const toggleCountry = (v) => {
    setCountryOpen(v);
    if (v) setAgeOpen(false);
  };

  const setCountry = (iso) => {
    setForm((f) => ({ ...f, country: iso }));
    if (errors.phone) setErrors((er) => ({ ...er, phone: undefined }));
  };

  const stage = STAGES.find((s) => s.id === stageId);
  const stepColors = [C.purple, stage.color, C.send];
  const accent = stepColors[step - 1];

  const trackStage =
    track && track.id !== "unsure" ? STAGES.find((s) => s.tracks.some((t) => t.id === track.id)) : null;

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      if (countryOpenRef.current) setCountryOpen(false);
      else if (ageOpenRef.current) setAgeOpen(false);
      else onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  useEffect(() => {
    if (step === 1) firstRef.current?.focus();
    setAgeOpen(false);
    setCountryOpen(false);
  }, [step]);

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  const setAge = (v) => {
    setForm((f) => ({ ...f, age: v }));
    if (errors.age) setErrors((er) => ({ ...er, age: undefined }));
  };

  const go = (n) => {
    setDir(n > step ? 1 : -1);
    setStep(n);
  };

  const validateStep1 = () => {
    const er = {};
    if (form.childName.trim().length < 2) er.childName = "اكتب اسم الطالب";
    if (form.parentName.trim().length < 2) er.parentName = "اكتب اسم ولي الأمر";
    if (!isValidPhone(cleanPhone(form.phone, country), country))
      er.phone = country.iso === "EG" ? "اكتب رقم واتساب مصري صحيح" : "اكتب رقم واتساب صحيح للدولة المختارة";
    if (!form.age) er.age = "اختر عمر الطفل";
    setErrors(er);
    return Object.keys(er).length === 0;
  };

  const chooseTrack = (t, s) => {
    setTrack(t);
    setTrackError("");
    if (s) setStageId(s.id);
  };

  const changeStage = (id) => {
    setStageId(id);
    const s = STAGES.find((x) => x.id === id);
    if (track && track.id !== "unsure" && !s.tracks.some((t) => t.id === track.id)) setTrack(null);
  };

  const phoneIntl = `+${country.dial}${cleanPhone(form.phone, country)}`;

  /* الإيموجي مكتوبة بـ Unicode escape عشان متتأثرش بترميز الملف */
  const buildMessage = () =>
    [
      "*طلب تسجيل جديد — عهد أكاديمي* \u{1F393}",
      "",
      "\u{1F466} *بيانات الطالب*",
      `• الاسم: ${form.childName.trim()}`,
      `• العمر: ${form.age} سنة`,
      "",
      "\u{1F46A} *بيانات ولي الأمر*",
      `• الاسم: ${form.parentName.trim()}`,
      `• واتساب: ${phoneIntl}`,
      "",
      "\u{1F4DA} *المسار المطلوب*",
      ...(track.id === "unsure"
        ? [`• ${track.en}`]
        : [`• المرحلة: ${trackStage.num} — ${trackStage.title}`, `• الكورس: ${track.name} (${track.en})`]),
      "",
      "برجاء التواصل معنا لتأكيد الحجز \u{1F64F}",
    ].join("\n");

  const send = () => {
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  const onPrimary = () => {
    if (step === 1) {
      if (validateStep1()) go(2);
    } else if (step === 2) {
      if (!track) return setTrackError("اختر كورس أو مسار عشان تكمّل");
      go(3);
    } else {
      send();
    }
  };

  const variants = {
    enter: (d) => ({ opacity: 0, x: d * -26 }),
    center: { opacity: 1, x: 0 },
    exit: (d) => ({ opacity: 0, x: d * 26 }),
  };

  return createPortal(
    <motion.div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label="تسجيل طفل جديد"
      style={{ fontFamily: FONT }}
      className="fixed inset-0 z-[80] flex items-center justify-center p-0 lg:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <div onClick={onClose} className="absolute inset-0 bg-[#1D1433]/35 backdrop-blur-xl" />

      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.97, y: 10 }}
        transition={{ duration: 0.3, ease: EASE }}
        style={{ "--a": accent }}
        className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-[0_30px_80px_-20px_rgba(29,20,51,0.55)] lg:h-[min(92dvh,680px)] lg:w-1/2 lg:min-w-[560px] lg:rounded-[28px]"
      >
        <motion.div
          initial={false}
          animate={{ backgroundColor: accent }}
          transition={{ duration: 0.4 }}
          className="h-1.5 w-full shrink-0"
        />

        {/* الهيدر */}
        <motion.div
          initial={false}
          animate={{ backgroundColor: `${accent}14` }}
          transition={{ duration: 0.4 }}
          className="relative shrink-0 overflow-hidden px-4 pb-4 pt-3 sm:px-8"
        >
          <motion.span
            aria-hidden
            initial={false}
            animate={{ backgroundColor: `${accent}22` }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute -left-10 -top-14 h-36 w-36 rounded-full"
          />
          <motion.span
            aria-hidden
            initial={false}
            animate={{ backgroundColor: `${accent}18` }}
            transition={{ duration: 0.4 }}
            className="pointer-events-none absolute -bottom-12 right-6 h-24 w-24 rotate-12 rounded-[28px]"
          />

          <div className="relative z-10 flex items-center justify-between">
            <span className="text-[14px] font-black text-[#2D1469]">سجّل طفلك في عهد أكاديمي</span>
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-[#6B6880] transition-colors hover:bg-white hover:text-[#2D1469]"
            >
              <X size={19} />
            </button>
          </div>

          <div className="relative z-10 mt-3">
            <Stepper step={step} colors={stepColors} />
          </div>
        </motion.div>

        {/* المحتوى */}
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 py-5 sm:px-8">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={step}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.22, ease: EASE }}
            >
              {/* الخطوة 1 */}
              {step === 1 && (
                <div>
                  <Title sub="هنستخدم بياناتك للتواصل وتأكيد الحجز.">أدخل بياناتك للبدء</Title>

                  <div className="grid gap-3.5 sm:grid-cols-2">
                    <Field error={errors.childName}>
                      <label className={tileClass(errors.childName)}>
                        <span className={tileLabel} style={{ color: "var(--a)" }}>
                          اسم الطالب
                        </span>
                        <input
                          ref={firstRef}
                          value={form.childName}
                          onChange={set("childName")}
                          placeholder="الاسم بالكامل"
                          className={tileInput}
                        />
                      </label>
                    </Field>

                    <Field error={errors.parentName}>
                      <label className={tileClass(errors.parentName)}>
                        <span className={tileLabel} style={{ color: "var(--a)" }}>
                          اسم ولي الأمر
                        </span>
                        <input
                          value={form.parentName}
                          onChange={set("parentName")}
                          placeholder="اسمك"
                          className={tileInput}
                        />
                      </label>
                    </Field>

                    <Field error={errors.phone}>
                      <PhoneField
                        phone={form.phone}
                        country={country}
                        onPhone={set("phone")}
                        onCountry={setCountry}
                        error={errors.phone}
                        open={countryOpen}
                        setOpen={toggleCountry}
                      />
                    </Field>

                    <Field error={errors.age}>
                      <AgeSelect
                        value={form.age}
                        onChange={setAge}
                        error={errors.age}
                        open={ageOpen}
                        setOpen={toggleAge}
                      />
                    </Field>
                  </div>
                </div>
              )}

              {/* الخطوة 2 */}
              {step === 2 && (
                <div>
                  <Title sub="اختر كورس واحد. القسم غير المختار بيفضل خافت لحد ما تضغط عليه.">
                    اختر المسار المناسب
                  </Title>

                  <div className="grid gap-3 md:grid-cols-2">
                    {STAGES.map((s) => {
                      const Icon = s.icon;
                      const active = s.id === stageId;
                      return (
                        <div
                          key={s.id}
                          className={`rounded-3xl border-2 p-2.5 transition-all duration-300 ${
                            active ? "" : "opacity-50 saturate-50 hover:opacity-80"
                          }`}
                          style={{
                            borderColor: active ? s.color : "#E4DCF3",
                            backgroundColor: active ? `${s.color}0D` : "#FAF8FE",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() => changeStage(s.id)}
                            aria-pressed={active}
                            className="mb-2 flex w-full items-center gap-2.5 px-1 py-1 text-start"
                          >
                            <span
                              className="grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all duration-300"
                              style={{
                                backgroundColor: active ? s.color : `${s.color}22`,
                                color: active ? "#FFFFFF" : s.color,
                              }}
                            >
                              <Icon size={18} strokeWidth={2.4} />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block text-[11px] font-extrabold leading-none" style={{ color: s.color }}>
                                {s.num}
                              </span>
                              <span className="mt-1 block text-[14px] font-black leading-tight text-[#2D1469]">
                                {s.short}
                              </span>
                            </span>
                          </button>

                          <div className="flex flex-col gap-2">
                            {s.tracks.map((t) => (
                              <TrackRow
                                key={t.id}
                                track={t}
                                color={s.color}
                                selected={track?.id === t.id}
                                onSelect={(tr) => chooseTrack(tr, s)}
                              />
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-3">
                    <TrackRow
                      dashed
                      track={UNSURE}
                      color={C.purple}
                      selected={track?.id === "unsure"}
                      onSelect={(t) => chooseTrack(t)}
                    />
                  </div>

                  <AnimatePresence>
                    {trackError && (
                      <motion.p
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        className="mt-2.5 text-center text-xs font-bold text-[#E64B4B]"
                      >
                        {trackError}
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* الخطوة 3 */}
              {step === 3 && track && (
                <div>
                  <Title sub="هيتفتح الواتساب والرسالة جاهزة، وتضغط إرسال بس.">راجع بياناتك وابعتها</Title>

                  <div
                    className="flex items-center gap-3 rounded-2xl border-2 p-3"
                    style={{
                      borderColor: trackStage ? trackStage.color : C.purple,
                      backgroundColor: `${trackStage ? trackStage.color : C.purple}10`,
                    }}
                  >
                    <span
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
                      style={{ backgroundColor: track.bg, color: track.color }}
                    >
                      <track.icon size={24} strokeWidth={2.2} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <span className="block text-[15px] font-black leading-tight text-[#2D1469]">
                        {track.id === "unsure" ? "محتاج استشارة" : track.name}
                      </span>
                      <span className="mt-0.5 block text-xs font-bold text-[#7B7592]">
                        {track.id === "unsure" ? "هنساعدك تختار المناسب" : track.en}
                      </span>
                    </div>
                    <span
                      className="shrink-0 rounded-full px-3 py-1 text-[11px] font-black text-white"
                      style={{ backgroundColor: trackStage ? trackStage.color : C.purple }}
                    >
                      {trackStage ? trackStage.num : "استشارة"}
                    </span>
                  </div>

                  <div className="mt-2.5 grid grid-cols-2 gap-2.5">
                    <InfoTile label="اسم الطالب" value={form.childName.trim()} />
                    <InfoTile label="العمر" value={`${form.age} سنة`} />
                    <InfoTile label="ولي الأمر" value={form.parentName.trim()} />
                    <InfoTile label="واتساب" value={phoneIntl} ltr />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* الفوتر */}
        <div className="shrink-0 border-t border-[#EDE6F8] bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-8">
          <AnimatePresence initial={false}>
            {step === 2 && track && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="mb-2.5 flex items-center gap-2 text-[13px] font-extrabold text-[#2D1469]">
                  <span
                    className="h-2.5 w-2.5 shrink-0 rounded-full"
                    style={{ backgroundColor: trackStage ? trackStage.color : C.purple }}
                  />
                  <span className="text-[#7B7592]">اخترت:</span>
                  <span className="truncate">
                    {trackStage ? `${trackStage.short} · ${track.name}` : "محتاج استشارة"}
                  </span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {step > 1 && (
              <button
                type="button"
                onClick={() => go(step - 1)}
                aria-label="رجوع"
                className="flex h-12 shrink-0 items-center justify-center gap-1 rounded-full border-2 border-[#E4DCF3] px-3.5 text-sm font-extrabold text-[#6B6880] transition-colors hover:border-[#B9A6E6] hover:text-[#2D1469] sm:px-5"
              >
                <ChevronRight size={17} />
                <span>رجوع</span>
              </button>
            )}

            <motion.button
              type="button"
              onClick={onPrimary}
              initial={false}
              animate={{ backgroundColor: accent }}
              transition={{ duration: 0.4 }}
              whileTap={{ scale: 0.98 }}
              className="group flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-4 text-[14px] font-black text-white shadow-[0_12px_24px_-12px_rgba(29,20,51,0.6)] hover:brightness-110 sm:text-[15px]"
            >
              <span className="truncate">
                {step === 1 && (
                  <>
                    التالي<span className="hidden sm:inline"> — اختر المسار</span>
                  </>
                )}
                {step === 2 && (
                  <>
                    التالي<span className="hidden sm:inline"> — مراجعة وإرسال</span>
                  </>
                )}
                {step === 3 && (
                  <>
                    ابعت<span className="hidden sm:inline"> الطلب</span> على الواتساب
                  </>
                )}
              </span>
              {step < 3 ? (
                <ChevronLeft size={18} className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
              ) : (
                <MessageCircle size={19} strokeWidth={2.4} className="shrink-0" />
              )}
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

/* =====================================================
   روابط النافبار
===================================================== */
// import React, { useEffect, useState } from "react";
// import { Link, useLocation, useNavigate } from "react-router-dom";
// import { AnimatePresence } from "framer-motion";
// import { Menu, X } from "lucide-react";

// import { assets } from "../assets/frontend_assets/assets";
// // عدّل المسار لو ملف الهيرو في مكان تاني
// import { RegistrationModal } from "./Hero";

// const FONT = "'Cairo', sans-serif";
// const NAV_HEIGHT = 72;

const links = [
  { name: "رحلة التعلم", ids: ["journey"], match: "رحلة المبرمج الصغير" },
  { name: "الكورسات", ids: ["courses"], match: "كورسات ومسارات طفلك" },
  { name: "ليه عهد", ids: ["whyUs", "why"], match: "عهد أكاديمي مختلفة" },
  { name: "آراء الأهالي", ids: ["testimonials"], match: "أولياء الأمور يقولون عنا" },
];

const pageLinks = [{ name: "للآباء", to: "/parents" }];

/* =====================================================
   النافبار
===================================================== */
const Navbar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    let ticking = false;

    const update = () => {
      setScrolled(window.scrollY > 10);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

  const findSection = (item) => {
    for (const id of item.ids) {
      const el = document.getElementById(id);
      if (el) return el;
    }
    if (!item.match) return null;
    return (
      Array.from(document.querySelectorAll("section")).find((el) =>
        el.textContent.includes(item.match)
      ) || null
    );
  };

  // الـ Navbar ثابت ظاهر دايمًا، فنخصم ارتفاعه عشان القسم ما يتغطّاش
  const targetTop = (el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    return Math.max(top - NAV_HEIGHT - 8, 0);
  };

  const goToSection = (item) => {
    setShowSidebar(false);

    const scroll = (tries = 0) => {
      const el = findSection(item);

      if (!el) {
        if (tries < 10) setTimeout(() => scroll(tries + 1), 100);
        return;
      }

      window.scrollTo({ top: targetTop(el), behavior: "smooth" });

      setTimeout(() => {
        const diff = Math.abs(window.scrollY - targetTop(el));
        if (diff > 12) window.scrollTo({ top: targetTop(el), behavior: "smooth" });
      }, 900);
    };

    if (pathname === "/") {
      setTimeout(() => scroll(), showSidebar ? 300 : 0);
    } else {
      navigate("/");
      setTimeout(() => scroll(), 150);
    }
  };

  const linkClass =
    "text-[15px] font-bold text-[#1F1637] transition-colors duration-300 hover:text-[#E3A008]";

  return (
    <div dir="rtl" style={{ fontFamily: FONT }} className="h-[72px]">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 bg-white transition-shadow duration-300 ${
          scrolled ? "shadow-[0_8px_24px_-18px_rgba(45,20,105,0.35)]" : ""
        }`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className="mx-auto flex h-[72px] max-w-[1080px] items-center justify-between gap-4 px-5 sm:px-7"
        >
          <div className="flex shrink-0 items-center gap-3">
            <Link to="/" onClick={scrollToTop} className="flex items-center">
              <img
                src={assets.logoooooooooo}
                alt="عهد أكاديمي"
                className="h-auto w-[7rem] object-contain md:w-[8rem]"
              />
            </Link>
          </div>

          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((item) => (
              <li key={item.name}>
                <button type="button" onClick={() => goToSection(item)} className={linkClass}>
                  {item.name}
                </button>
              </li>
            ))}

            {pageLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={scrollToTop}
                  className={`${linkClass} ${pathname === item.to ? "!text-[#E3A008]" : ""}`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowRegister(true)}
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full bg-[#F5B82E] px-4 text-[13px] font-black text-[#2D1469] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_22px_-12px_rgba(245,184,46,0.9)] sm:h-11 sm:px-6 sm:text-sm"
            >
              سجّل طفلك
            </button>

            <button
              type="button"
              aria-label="فتح القائمة"
              onClick={() => setShowSidebar(true)}
              className="p-1 text-[#1F1637] lg:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Sidebar */}
      <div
        aria-hidden
        onClick={() => setShowSidebar(false)}
        className={`fixed inset-0 z-[55] bg-[#1D1433]/40 backdrop-blur-[2px] transition-opacity duration-300 ${
          showSidebar ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`fixed right-0 top-0 z-[60] h-full overflow-hidden bg-white shadow-2xl shadow-[#2D1469]/20 transition-all duration-500 ease-in-out ${
          showSidebar ? "w-full translate-x-0 opacity-100 sm:w-80" : "w-0 translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[#EDE6F8] px-5 py-4">
            <img src={assets.logoooooooooo} alt="عهد أكاديمي" className="h-auto w-[7rem] object-contain" />
            <button
              type="button"
              aria-label="إغلاق القائمة"
              onClick={() => setShowSidebar(false)}
              className="grid h-9 w-9 place-items-center rounded-full bg-[#F5F1FB] text-[#2D1469] transition-colors hover:bg-[#EDE6F8]"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5 px-5 py-5">
            {links.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => goToSection(item)}
                className="rounded-2xl px-4 py-3 text-start font-bold text-[#1F1637] transition-colors duration-200 hover:bg-[#F5F1FB] hover:text-[#2D1469]"
              >
                {item.name}
              </button>
            ))}

            {pageLinks.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => {
                  setShowSidebar(false);
                  scrollToTop();
                }}
                className={`rounded-2xl px-4 py-3 text-start font-bold transition-colors duration-200 hover:bg-[#F5F1FB] hover:text-[#2D1469] ${
                  pathname === item.to ? "bg-[#F5F1FB] text-[#2D1469]" : "text-[#1F1637]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto px-5 pb-6">
            <button
              type="button"
              onClick={() => {
                setShowSidebar(false);
                setShowRegister(true);
              }}
              className="flex h-12 w-full items-center justify-center rounded-full bg-[#F5B82E] text-[15px] font-black text-[#2D1469]"
            >
              سجّل طفلك
            </button>
          </div>
        </div>
      </div>

      {/* موديل التسجيل */}
      <AnimatePresence>
        {showRegister && <RegistrationModal onClose={() => setShowRegister(false)} />}
      </AnimatePresence>
    </div>
  );
};

export default Navbar;