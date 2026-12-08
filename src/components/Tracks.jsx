import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import Values from "./Values";
import {
  Clock3,
  CalendarDays,
  Users,
  X,
  Check,
  GraduationCap,
  Compass,
  Sparkles,
  Info,
  MessageCircle,
  Heart,
  ChevronsDown,
  ChevronLeft,
  Rocket,
  Flag,
} from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];

const C = {
  purple: "#2D1469",
  purpleLight: "#4B2D8F",
  gold: "#E3A008",
  text: "#6B6880",
  border: "#EDE6F8",
};

const FONT = "'Cairo', sans-serif";
const WHATSAPP = "https://wa.me/201121360736"; // واتساب الأكاديمية
const COURSE_LABELS = ["الكورس الأول", "الكورس الثاني", "الكورس الثالث"];

/* رابط واتساب برسالة جاهزة فيها بيانات الكورس المضغوط عليه */
const buildWhatsAppLink = (course) => {
  const { title, english, age, duration, sessions, price, unit } = course;

  const message = `السلام عليكم 👋
أنا مهتم بالاستفسار عن:

📚 الكورس: ${title} (${english})
👦 السن: ${age}
📅 المدة: ${duration}
⏱️ عدد الحصص: ${sessions}
💰 السعر: ${price} ${unit}

ممكن تفاصيل أكتر عن الكورس وطريقة الحجز والمواعيد المتاحة؟`;

  return `${WHATSAPP}?text=${encodeURIComponent(message)}`;
};

/* هوية لونية خفيفة لكل مجال */
const THEMES = {
  1: { accent: "#F2A900", soft: "#FFF9E8", border: "#F7E3A6", chip: "#FDF0C4" }, // Scratch
  2: { accent: "#3C8DD9", soft: "#F1F7FE", border: "#D3E6F8", chip: "#E0EEFB" }, // Python
  7: { accent: "#E64B9A", soft: "#FFF2F8", border: "#F9D3E5", chip: "#FCE0EE" }, // Digital Art
  3: { accent: "#F16529", soft: "#FFF5EF", border: "#FAD9C7", chip: "#FDE6D9" }, // Web
  4: { accent: "#7545D5", soft: "#F6F1FE", border: "#E0D3F8", chip: "#EBE0FC" }, // Game
  5: { accent: "#0891B2", soft: "#EDFAFD", border: "#C4E9F2", chip: "#D9F2F8" }, // Mobile
  6: { accent: "#25A765", soft: "#F0FAF5", border: "#CBEBDA", chip: "#DDF3E7" }, // Data
};

/* ==============================
   COURSE LOGOS
================================ */

/* لوجو كامل على مربع (Scratch / Python): الخلفية والاسم جوه الـ SVG نفسه */
const PythonIcon = () => (
  <svg viewBox="0 0 64 64" className="h-full w-full" role="img" aria-label="Python">
    <defs>
      <linearGradient id="pyBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#5B3AA8" />
        <stop offset="1" stopColor="#2D1469" />
      </linearGradient>
    </defs>
    <rect width="64" height="64" fill="url(#pyBg)" />
    <g transform="translate(15.5 7) scale(0.54)">
      <path
        fill="#3C8DD9"
        d="M32 5C17 5 18 12 18 18v7h15v3H12C5 28 4 36 4 42s4 11 11 11h7v-9c0-6 5-10 11-10h12c6 0 10-4 10-10V17C55 8 45 5 32 5Z"
      />
      <circle cx="26" cy="14" r="3" fill="white" />
      <path
        fill="#FFD43B"
        d="M32 59c15 0 14-7 14-13v-7H31v-3h21c7 0 8-8 8-14s-4-11-11-11h-7v9c0 6-5 10-11 10H19c-6 0-10 4-10 10v7c0 9 10 12 23 12Z"
      />
      <circle cx="38" cy="50" r="3" fill="white" />
    </g>
    <text
      x="32"
      y="55.5"
      textAnchor="middle"
      fontSize="9.5"
      fontWeight="800"
      fill="#FFFFFF"
      fontFamily="Cairo, Arial, sans-serif"
    >
      Python
    </text>
  </svg>
);

const ScratchIcon = () => (
  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#8A5CF5] to-[#4B2D8F]">
    <img
      src={assets.scratchtt}
      alt="Scratch"
      draggable={false}
      className="h-[82%] w-[82%] object-contain"
    />
  </div>
);

const HtmlIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10">
    <path fill="#E44D26" d="M9 3h46l-4 50-19 8-19-8Z" />
    <path fill="#F16529" d="M32 7h19l-4 42-15 7Z" />
    <path
      fill="white"
      d="M19 15h27l-1 6H25l1 6h18l-2 19-10 4-10-4-1-10h6l1 5 5 2 5-2 1-8H20Z"
    />
  </svg>
);

const FlutterIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10">
    <path fill="#47C5FB" d="M36 4h21L22 39 11 28Z" />
    <path fill="#40D0FD" d="M36 29h21L36 50 25 39Z" />
    <path fill="#00569E" d="m25 39 11 11-11 11-11-11Z" />
    <path fill="#00B5F8" d="M36 50h21L46 61 25 40Z" />
  </svg>
);

const GameIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10" role="img" aria-label="Game Development">
    <rect x="4" y="16" width="56" height="32" rx="16" fill="#7545D5" />
    <rect x="13" y="29" width="14" height="4" rx="2" fill="#FFFFFF" />
    <rect x="18" y="24" width="4" height="14" rx="2" fill="#FFFFFF" />
    <circle cx="42" cy="28" r="3" fill="#FFFFFF" />
    <circle cx="49" cy="34" r="3" fill="#FFFFFF" />
  </svg>
);

const DataIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10" role="img" aria-label="Data Analysis">
    <rect x="9" y="30" width="12" height="22" rx="3" fill="#25A765" />
    <rect x="26" y="18" width="12" height="34" rx="3" fill="#3CCB86" />
    <rect x="43" y="8" width="12" height="44" rx="3" fill="#178A52" />
    <rect x="5" y="54" width="54" height="3.5" rx="1.75" fill="#BFE3CF" />
  </svg>
);

const ArtIcon = () => (
  <svg viewBox="0 0 64 64" className="h-9 w-9 sm:h-10 sm:w-10" role="img" aria-label="Digital Art">
    <path
      d="M32 6C17 6 6 16.5 6 30c0 12 9.5 22 22 22 4 0 5.5-2.5 5.5-5 0-3-2.5-4-2.5-7s2.5-5 6-5h7C53 35 58 31 58 25 58 14 46 6 32 6Z"
      fill="#FFE3F0"
      stroke="#E64B9A"
      strokeWidth="2.5"
      strokeLinejoin="round"
    />
    <circle cx="20" cy="29" r="4.2" fill="#E64B9A" />
    <circle cx="30" cy="17.5" r="4.2" fill="#FFB020" />
    <circle cx="44" cy="18.5" r="4.2" fill="#4C97FF" />
    <circle cx="49" cy="30" r="4.2" fill="#25A765" />
  </svg>
);

/* ==============================
   COURSE DATA
================================ */

/* المرحلة الأولى: التأسيس (سكراتش · بايثون) */
const FOUNDATION = [
  {
    id: 1,
    title: "كورس المبدعين",
    english: "Scratch",
    description:
      "أول خطوة في عالم البرمجة — بأسلوب التلعيب وصناعة الألعاب والقصص.",
    age: "5 - 10 سنوات",
    duration: "3 شهور",
    sessions: "12 حصة",
    price: "4,332",
    unit: "جنيه / الكورس",
    details: {
      intro:
        "كورس متكامل يُعرّف طفلك بعالم البرمجة عن طريق Scratch بأسلوب بسيط وتفاعلي يعتمد على التلعيب (Gamification)، فيصنع أكثر من 24 مشروعًا وألعابه الخاصة وينمو بإبداع وثقة.",
      learns: [
        "أساسيات البرمجة باستخدام Scratch",
        "التعرف على الكمبيوتر وطرق التعامل معه",
        "Debugging وحل المشكلات البرمجية",
        "تصميم الألعاب والقصص التفاعلية",
        "مهارات البحث والتفكير وحل المشكلات",
        "اكتشاف قيم تربوية من خلال قصص الأنبياء",
      ],
      extras: [
        "تعلم عملي وتطبيقي",
        "أسلوب ممتع قائم على التلعيب",
        "يبني الثقة والاستقلالية",
        "أكثر من 24 مشروعًا من تنفيذ الطالب",
      ],
      story: {
        title: "البرمجة بقصص الأنبياء والصحابة",
        intro:
          "نُقدّم للطفل تعلّم البرمجة من خلال رحلة تربط بين الأساسيات البرمجية والقيم والمعاني العظيمة في قصص الأنبياء، بأسلوب عملي وتفاعلي مناسب لعمره.",
        rows: [
          {
            tag: "60 دقيقة",
            text: "يتعلّم الطفل **أساسيات برمجية** من خلال أنشطة ومشاريع تطبيقية.",
          },
          {
            tag: "آخر 15 دقيقة",
            text: "نحكي **قصة** من قصص الأنبياء بطريقة تفاعلية ملهمة ونربطها بحياة الطفل.",
          },
          {
            tag: "مثال",
            text: "**قصة سيدنا أيوب عليه السلام:** نتعلّم الصبر، ونطبّقه بمهمة عملية — الطفل يزرع نبتة ويرعاها ويراقب نموها، فيتعلّم الصبر والمسؤولية والرحمة.",
          },
        ],
      },
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <ScratchIcon />,
    fullTile: true,
  },
  {
    id: 2,
    title: "كورس بايثون",
    english: "Python",
    description:
      "مسار متكامل لتعليم البرمجة بلغة Python من الأساسيات للمفاهيم المتقدمة.",
    age: "12 - 15 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "24 حصة",
    price: "5,205",
    unit: "جنيه / المسار",
    details: {
      intro:
        "رحلة عملية وتفاعلية يبدأ فيها الطالب من أساسيات Python ويتطور خطوة بخطوة حتى المفاهيم المتقدمة، مع تنمية التفكير المنطقي وحل المشكلات والتحليل.",
      learns: [
        "التفكير المنطقي",
        "حل المشكلات",
        "مهارات التحليل",
        "إتقان لغة Python",
        "خبرة عملية للمسابقات البرمجية",
      ],
      modules: [
        {
          name: "Python Basics",
          text: "أساسيات Python — 3 شهور.",
        },
        {
          name: "Advanced Python",
          text: "التطبيقات والمشروعات والمفاهيم المتقدمة — 3 شهور.",
        },
      ],
      extras: [
        "مسابقة خاصة بين طلاب الأكاديمية بجوائز",
        "تدريب مكثف على أجواء المسابقات العالمية مثل ICPC",
      ],
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <PythonIcon />,
    fullTile: true,
  },
];

/* المرحلة الثانية: المسارات المتخصصة (5 مجالات: 3 في صف و2 تحتهم) */
const SPECIALIZED = [
  {
    id: 7,
    title: "كورس الفن الرقمي",
    english: "Digital Art",
    description: "فن الرسم الرقمي مع قصص الصحابة — إبداع وقيم مع بعض.",
    age: "7 - 15 سنة",
    duration: "3 شهور",
    sessions: "12 حصة",
    price: "5,997",
    unit: "جنيه / الكورس",
    details: {
      intro:
        "رحلة إبداعية تجمع بين الفن والقيم، يتعلّم فيها الطالب مهارات الرسم الرقمي الحديثة من خلال قصص ملهمة لصحابة رسول الله ﷺ، ويحوّل دروسهم وقيمهم إلى أعمال فنية إبداعية.",
      learns: [
        "أساسيات الرسم الرقمي واستخدام أدواته",
        "التكوين الفني وبناء المشهد",
        "الألوان والتظليل وإضاءة المشهد",
        "تصميم مشاهد معبّرة عن القصة",
        "تنمية الخيال والإبداع البصري",
        "إخراج أعمال متكاملة (Posters · Scenes · Characters)",
      ],
      extras: [
        "مثال: قصة الصحابي أبو هريرة رضي الله عنه",
        "نحوّل رمزًا من القصة لرسمة رقمية خطوة بخطوة",
      ],
      note: "يتطلب تابلت للرسم أو Pen Tablet",
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <ArtIcon />,
  },
  {
    id: 3,
    title: "مسار تطوير الويب",
    english: "Web Development",
    description: "رحلة متكاملة لبناء مواقع احترافية من الصفر حتى أحدث التقنيات.",
    age: "12 - 15 سنة",
    duration: "3 كورسات",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / الكورس",
    details: {
      intro:
        "مسار تدريبي عملي يعلّم الطالب تطوير مواقع ويب حديثة من الأساسيات حتى بناء مواقع احترافية باستخدام أحدث التقنيات (Frameworks) — ومن أول يوم بيبني مواقع بإيده.",
      learns: [
        "تطبيق عملي من أول يوم",
        "أكثر من 24 مشروعًا في كل كورس",
        "بناء مواقع حقيقية ومتنوعة",
        "تنمية التفكير المنطقي وحل المشكلات",
      ],
      modules: [
        {
          name: "HTML & CSS",
          text: "بناء مواقع وتعلم أساسيات تصميم وتنسيق صفحات الويب.",
        },
        {
          name: "HTML, CSS & JavaScript",
          text: "إضافة التفاعل والحركة وبناء مشاريع ديناميكية.",
        },
        {
          name: "Frameworks",
          text: "تطوير مواقع متقدمة بأطر حديثة مثل React.",
        },
      ],
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <HtmlIcon />,
  },
  {
    id: 4,
    title: "مسار تطوير الألعاب",
    english: "Game Development",
    description: "من أساسيات تطوير الألعاب إلى تصميم ألعاب احترافية قابلة للنشر.",
    age: "12 - 17 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / كل 3 شهور",
    details: {
      intro:
        "مسار عملي يتدرّج بالطالب من بناء أولى ألعابه باستخدام Python و Godot، ثم تطوير ألعاب أكثر احترافية باستخدام Unity، مع التركيز على بناء مشاريع حقيقية.",
      learns: [
        "تنمية التفكير المنطقي وحل المشكلات والإبداع",
        "تصميم وتطوير ألعاب بمستويات",
        "أكثر من 24 مشروعًا في المسار",
        "بناء ألعاب حقيقية من أول يوم",
      ],
      modules: [
        {
          name: "Python + Godot",
          text: "بناء ألعاب 2D و 3D بسيطة وتصميم الشخصيات والمراحل.",
        },
        {
          name: "Unity",
          text: "تطوير ألعاب احترافية وإنتاج لعبة متكاملة قابلة للنشر.",
        },
      ],
      extras: [
        "Portfolio يضم ألعاب الطالب ومشاريعه",
        "إتقان أدوات احترافية: Python · Godot · Unity",
      ],
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <GameIcon />,
  },
  {
    id: 5,
    title: "مسار تطوير التطبيقات",
    english: "Mobile Development",
    description: "بناء تطبيقات الموبايل من الفكرة إلى النشر.",
    age: "12 - 17 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / كل 3 شهور",
    details: {
      intro:
        "مسار متكامل لتعلم تطوير تطبيقات الموبايل، يبدأ ببناء تطبيقات حقيقية بسهولة وسرعة باستخدام FlutterFlow، ثم التعمق في تطبيقات احترافية باستخدام Dart و Flutter.",
      learns: [
        "بناء تطبيق حقيقي من أول يوم",
        "التعلّم بالتطبيق والمشاريع العملية",
        "تدرّج واضح من التصميم للتطوير الكامل",
        "مخرجات حقيقية (تطبيقات جاهزة) للـ Portfolio",
      ],
      modules: [
        {
          name: "FlutterFlow",
          text: "تصميم وتطوير تطبيقات احترافية بدون كود.",
        },
        {
          name: "Flutter & Dart",
          text: "تطوير تطبيقات احترافية باستخدام الكود.",
        },
      ],
      extras: [
        "بناء تطبيقين متكاملين",
        "Portfolio قوي يعرض مشاريع الطالب",
      ],
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <FlutterIcon />,
  },
  {
    id: 6,
    title: "مسار تحليل البيانات",
    english: "Data Analysis",
    description: "من فهم البيانات إلى اتخاذ قرارات ذكية ومدخل للذكاء الاصطناعي.",
    age: "12 - 17 سنة",
    duration: "6 شهور (كورسين)",
    sessions: "12 حصة/كورس",
    price: "5,997",
    unit: "جنيه / كل 3 شهور",
    details: {
      intro:
        "مسار عملي يُعدّ الطالب ليصبح محلل بيانات (Data Analyst) قادرًا على جمع البيانات وتحليلها واكتشاف الأنماط واستخراج رؤى وتوصيات، مع مدخل تطبيقي لعالم الذكاء الاصطناعي (AI).",
      learns: [
        "التعامل مع البيانات وتنظيمها",
        "تحليل البيانات واكتشاف الأنماط",
        "طرح الأسئلة الصحيحة لاستخلاص معلومات",
        "تحويل النتائج لتوصيات عملية",
        "مدخل لتطبيقات الذكاء الاصطناعي",
        "عرض النتائج بشكل احترافي",
      ],
      modules: [
        {
          name: "Data Analysis Fundamentals",
          text: "أساسيات تحليل البيانات — Excel/Sheets · SQL · Python.",
        },
        {
          name: "Advanced Analysis & AI Intro",
          text: "تحليل متقدم بـ Python ولوحات تفاعلية ومدخل للـ AI.",
        },
      ],
      extras: [
        "Portfolio يضم مشاريع وتقارير احترافية",
        "استخراج رؤى وتوصيات من البيانات",
      ],
      footnote: "حصص فردية (برايفت) · متاح التقسيط الشهري",
    },
    icon: <DataIcon />,
  },
];

/* ==============================
   STAGE HEADER
================================ */

const StageHeader = ({ number, label, title, subtitle, badge, BadgeIcon }) => (
  <div className="mb-4 flex flex-col gap-2.5 px-1 sm:mb-7 sm:px-0 sm:flex-row sm:items-center sm:justify-between">
    <div className="flex items-center gap-3">
      <span
        className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-xl font-black shadow-[0_8px_18px_-10px_rgba(45,20,105,0.6)] sm:h-12 sm:w-12"
        style={{ backgroundColor: C.purple, color: "#F5B82E" }}
      >
        {number}
      </span>

      <div className="min-w-0">
        <span className="block text-[11px] font-extrabold sm:text-xs" style={{ color: C.gold }}>
          {label}
        </span>
        <h3 className="text-lg font-black leading-[1.5] sm:text-2xl" style={{ color: C.purple }}>
          {title}
        </h3>
        <p className="mt-0.5 text-[11px] font-semibold leading-[1.8] text-[#6B6880] sm:text-[13px]">
          {subtitle}
        </p>
      </div>
    </div>

    {badge && (
      <span
        className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full bg-[#EADFFB] px-3.5 py-1.5 text-[11px] font-extrabold sm:text-xs"
        style={{ color: C.purple }}
      >
        <BadgeIcon size={13} />
        {badge}
      </span>
    )}
  </div>
);

/* ==============================
   SHARED SMALL PIECES
================================ */

const CHIP_ICON_COLORS = (Icon) =>
  Icon === Users ? "#3C8DD9" : Icon === CalendarDays ? "#E64B9A" : "#25A765";

const Chip = ({ icon: Icon, bg, children }) => (
  <span
    className="flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-extrabold text-[#3B3552] sm:px-2.5 sm:py-1.5 sm:text-[10.5px]"
    style={{ backgroundColor: bg }}
  >
    <Icon size={13} strokeWidth={2.4} style={{ color: CHIP_ICON_COLORS(Icon) }} />
    {children}
  </span>
);

const PriceLine = ({ price, unit, size = "lg" }) => (
  <div className="flex items-baseline gap-1.5">
    <strong
      className={`font-black leading-none ${size === "lg" ? "text-[26px]" : "text-[22px]"}`}
      style={{ color: C.gold }}
    >
      {price}
    </strong>
    <span className="text-[11px] font-extrabold text-[#5E5876] sm:text-xs">{unit}</span>
  </div>
);

/* ==============================
   COURSE CARD (لكل مجال هوية لونية خفيفة)
================================ */

const CourseCard = ({ course, index, onOpen }) => {
  const { title, english, description, age, duration, sessions, price, unit, icon, fullTile } =
    course;
  const t = THEMES[course.id];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-30px" }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: EASE }}
      whileHover={{ y: -4, boxShadow: "0 14px 30px -18px rgba(45,20,105,0.3)" }}
      style={{ backgroundColor: t.soft, borderColor: t.border }}
      className="relative flex h-full w-full flex-col gap-[18px] overflow-hidden rounded-2xl border px-5 pb-6 pt-8 sm:gap-4 sm:pb-[17px] sm:pt-[22px] shadow-[0_10px_28px_-18px_rgba(45,20,105,0.28)] transition-shadow"
    >
      {/* شريط اللون العلوي */}
      <span
        aria-hidden
        className="absolute inset-x-0 top-0 h-1.5"
        style={{ backgroundColor: t.accent }}
      />

      {/* الأيقونة + الاسم */}
      <div className="flex items-center gap-3.5">
        <div
          className={`grid h-[68px] w-[68px] shrink-0 place-items-center overflow-hidden rounded-2xl shadow-[0_4px_12px_-4px_rgba(45,20,105,0.25)] sm:h-[60px] sm:w-[60px] ${
            fullTile ? "" : "bg-white"
          }`}
        >
          {icon}
        </div>

        <div className="min-w-0 flex-1">
          <span
            dir="ltr"
            className="block text-start text-xs font-extrabold leading-none sm:text-[11px]"
            style={{ color: t.accent }}
          >
            {english}
          </span>
          <h4
            className="mt-1.5 text-[19px] font-black leading-[1.45] sm:text-[17px]"
            style={{ color: C.purple }}
          >
            {title}
          </h4>
        </div>
      </div>

      {/* الوصف */}
      <p className="text-[14px] font-bold leading-[2] text-[#5E5876] sm:min-h-[74px] sm:text-[12.5px] sm:leading-[1.95]">
        {description}
      </p>

      {/* المعلومات */}
      <div className="flex flex-wrap items-center gap-2">
        <Chip icon={Users} bg={t.chip}>{age}</Chip>
        <Chip icon={CalendarDays} bg={t.chip}>{duration}</Chip>
        <Chip icon={Clock3} bg={t.chip}>{sessions}</Chip>
      </div>

      {/* السعر + الزرار */}
      <div className="mt-auto flex flex-col gap-3 pt-1">
        <div
          className="flex items-center justify-between rounded-xl px-4 py-4 sm:py-3"
          style={{ backgroundColor: t.chip }}
        >
          <span className="text-[11px] font-extrabold text-[#5E5876]">السعر</span>
          <PriceLine price={price} unit={unit} />
        </div>

        <button
          type="button"
          onClick={() => onOpen(course)}
          className="group flex h-12 w-full items-center justify-center gap-2 rounded-full text-sm font-extrabold text-white shadow-[0_10px_22px_-12px_rgba(45,20,105,0.7)] sm:h-11 sm:text-[13px] transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
          style={{ background: "linear-gradient(135deg, #2D1469 0%, #4B2D8F 100%)" }}
        >
          اعرف المزيد
          <ChevronLeft
            size={16}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
        </button>
      </div>
    </motion.article>
  );
};

/* ==============================
   COURSE DETAILS MODAL
================================ */

const SectionTitle = ({ icon: Icon, children }) => (
  <div className="mb-3.5 flex items-center gap-3">
    <span
      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
      style={{ backgroundColor: "#F5F1FB", color: C.purple }}
    >
      <Icon size={19} strokeWidth={2.2} />
    </span>
    <h4 className="text-base font-extrabold sm:text-[17px]" style={{ color: C.purple }}>
      {children}
    </h4>
  </div>
);

/* نص فيه **كلمة مميزة** بتتحول لخط عريض */
const Rich = ({ text }) =>
  text.split("**").map((part, i) =>
    i % 2 ? (
      <strong key={i} className="font-black" style={{ color: C.purple }}>
        {part}
      </strong>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );

const MetaChip = ({ icon: Icon, bg = "#F5F1FB", children }) => (
  <span
    className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[13px] font-bold text-[#3B3552]"
    style={{ backgroundColor: bg }}
  >
    <Icon size={14} />
    {children}
  </span>
);

const CourseModal = ({ course, onClose }) => {
  const closeRef = useRef(null);
  const { title, english, description, age, duration, sessions, price, unit, icon, fullTile, details } =
    course;
  const t = THEMES[course.id];

  // قفل سكرول الصفحة + إغلاق بزر Esc
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    closeRef.current?.focus();

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  return createPortal(
    <motion.div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={title}
      style={{ fontFamily: FONT }}
      className="fixed inset-0 z-[70] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      {/* الخلفية */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-[#1D1433]/60 backdrop-blur-[2px]"
      />

      {/* النافذة */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ duration: 0.35, ease: EASE }}
        className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl sm:max-h-[88vh] sm:max-w-[680px] sm:rounded-[28px]"
      >
        {/* الرأس */}
        <div
          className="relative flex items-center gap-4 px-5 py-5 sm:px-7"
          style={{ background: "linear-gradient(135deg, #2F1569 0%, #48298C 100%)" }}
        >
          <div
            className={`flex h-[58px] w-[58px] shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-white/20 shadow-[0_5px_16px_rgba(0,0,0,0.2)] sm:h-[66px] sm:w-[66px] ${
              fullTile ? "" : "bg-white"
            }`}
          >
            {icon}
          </div>

          <div className="min-w-0 flex-1">
            <span
              dir="ltr"
              className="block text-start text-[11px] font-bold text-[#F5B82E] sm:text-xs"
            >
              {english}
            </span>
            <h3 className="mt-0.5 text-lg font-black leading-[1.6] text-white sm:text-xl">
              {title}
            </h3>
          </div>

          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="grid h-10 w-10 shrink-0 place-items-center self-start rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-white/20"
          >
            <X size={20} />
          </button>
        </div>

        {/* شريط لون المجال */}
        <div className="h-1.5 shrink-0" style={{ backgroundColor: t.accent }} />

        {/* المحتوى */}
        <div className="flex-1 space-y-7 overflow-y-auto overscroll-contain px-5 py-5 sm:px-7 sm:py-6">
          <p className="text-sm font-medium leading-[2.15] text-[#3B3552] sm:text-[15px]">
            {details?.intro || description}
          </p>

          {/* معلومات سريعة */}
          <div className="flex flex-wrap items-center gap-2">
            <MetaChip icon={Users} bg={t.chip}>{age}</MetaChip>
            <MetaChip icon={CalendarDays} bg={t.chip}>{duration}</MetaChip>
            <MetaChip icon={Clock3} bg={t.chip}>{sessions}</MetaChip>
          </div>

          <div
            className="flex items-baseline gap-2 rounded-2xl px-5 py-4"
            style={{ backgroundColor: t.soft, border: `1px solid ${t.border}` }}
          >
            <strong className="text-2xl font-black" style={{ color: C.gold }}>
              {price}
            </strong>
            <span className="text-sm font-bold text-[#6B6880]">{unit}</span>
          </div>

          {/* ماذا يتعلّم طفلك */}
          {details?.learns && (
            <div>
              <SectionTitle icon={GraduationCap}>ماذا يتعلّم طفلك؟</SectionTitle>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {details.learns.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 rounded-xl bg-[#F8F5FD] p-3 text-sm font-semibold leading-[1.9] text-[#2B2540]"
                  >
                    <span
                      className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full"
                      style={{ backgroundColor: "#F5B82E", color: C.purple }}
                    >
                      <Check size={12} strokeWidth={3.5} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* محتوى المسار */}
          {details?.modules && (
            <div>
              <SectionTitle icon={Compass}>محتوى المسار</SectionTitle>
              <div className="space-y-3">
                {details.modules.map((m, i) => (
                  <div
                    key={m.name}
                    className="flex items-start gap-3.5 rounded-2xl border border-[#EDE6F8] p-4"
                  >
                    <span
                      className="grid h-10 w-10 shrink-0 place-items-center rounded-xl text-base font-black"
                      style={{ backgroundColor: C.purple, color: "#F5B82E" }}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <span className="text-[11px] font-extrabold" style={{ color: C.gold }}>
                        {COURSE_LABELS[i]}
                      </span>
                      <h5
                        dir="ltr"
                        className="text-start text-base font-extrabold leading-[1.6]"
                        style={{ color: C.purple }}
                      >
                        {m.name}
                      </h5>
                      <p className="mt-1 text-sm font-medium leading-[1.95] text-[#4A4560]">
                        {m.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* مميزات إضافية */}
          {details?.extras && (
            <div>
              <SectionTitle icon={Sparkles}>مميزات إضافية</SectionTitle>
              <ul className="space-y-2">
                {details.extras.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm font-semibold leading-[1.9] text-[#2B2540]"
                  >
                    <span
                      className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full"
                      style={{ backgroundColor: C.gold }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* قصص الأنبياء */}
          {details?.story && (
            <div>
              <SectionTitle icon={Heart}>{details.story.title}</SectionTitle>
              <p className="mb-4 text-sm font-medium leading-[2.1] text-[#3B3552]">
                {details.story.intro}
              </p>

              <div className="rounded-2xl border border-[#E4DAF5] bg-[#F5F1FB] p-3 sm:p-4">
                {details.story.rows.map((row, i) => (
                  <div
                    key={row.tag}
                    className={`flex flex-col gap-2.5 px-2 py-3.5 sm:flex-row sm:items-start sm:gap-4 ${
                      i > 0 ? "border-t border-dashed border-[#D2C3EE]" : ""
                    }`}
                  >
                    <span
                      className="w-fit shrink-0 rounded-lg px-3 py-1.5 text-center text-[13px] font-black sm:w-[116px]"
                      style={{ backgroundColor: "#F5B82E", color: C.purple }}
                    >
                      {row.tag}
                    </span>
                    <p className="text-sm font-medium leading-[2] text-[#3B3552]">
                      <Rich text={row.text} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* ملاحظة */}
          {details?.note && (
            <div className="flex items-start gap-2.5 rounded-2xl bg-[#F5F1FB] p-4 text-sm font-bold leading-[1.9] text-[#3B3552]">
              <Info size={18} className="mt-0.5 shrink-0" style={{ color: C.purple }} />
              {details.note}
            </div>
          )}
        </div>

        {/* الأزرار (ثابتة تحت) */}
        <div className="border-t border-[#EDE6F8] bg-white px-5 py-4 sm:px-7">
          <div className="flex">
            <a
              href={buildWhatsAppLink(course)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-full text-sm font-black text-white transition duration-300 hover:-translate-y-0.5 hover:brightness-110"
              style={{ backgroundColor: "#25D366" }}
            >
              <MessageCircle size={18} strokeWidth={2.2} />
              استفسر واحجز على الواتساب
            </a>
          </div>

          {details?.footnote && (
            <p className="mt-3 text-center text-xs font-semibold text-[#6B6880] sm:text-[13px]">
              {details.footnote}
            </p>
          )}
        </div>
      </motion.div>
    </motion.div>,
    document.body
  );
};

/* ==============================
   MAIN COMPONENT
================================ */

const Tracks = () => {
  const [selected, setSelected] = useState(null);
  const closeModal = React.useCallback(() => setSelected(null), []);
  const reduceMotion = useReducedMotion();

  return (
    <>
      <section
        id="courses"
        dir="rtl"
        style={{ fontFamily: FONT }}
        className="w-full scroll-mt-20 overflow-hidden bg-gradient-to-b from-[#F7F3FE] via-[#F2ECFC] to-[#F7F3FE] py-9 sm:py-16 lg:py-20"
      >
        <style>{`
          @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
        `}</style>

        <div className="mx-auto max-w-[1440px] px-3 sm:px-7">
          {/* Title */}
          <div className="mb-7 px-2 text-center sm:mb-14 sm:px-0">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ color: C.gold }}
              className="text-xs font-extrabold sm:text-sm"
            >
              الكورسات والمسارات
            </motion.span>

            <motion.h2
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ color: C.purple }}
              className="mt-2 text-2xl font-black sm:text-3xl lg:text-4xl"
            >
              كورسات ومسارات طفلك
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              style={{ color: C.text }}
              className="mx-auto mt-3 max-w-xl text-xs font-semibold leading-8 sm:text-sm"
            >
              رحلة على مرحلتين: نبدأ بالتأسيس، وبعدها يختار طفلك مساره المتخصص — اضغط
              "اعرف المزيد" لكل التفاصيل والأسعار.
            </motion.p>
          </div>

          {/* ========== المرحلة الأولى: التأسيس ========== */}
          <div className="mx-auto max-w-[860px] sm:rounded-[28px] sm:border sm:border-[#E6DDF6] sm:bg-white/60 sm:p-8 sm:shadow-[0_22px_48px_-32px_rgba(45,20,105,0.28)]">
            <StageHeader
              number="1"
              label="المرحلة الأولى"
              title="مرحلة التأسيس"
              subtitle="نقطة البداية لكل طفل: برمجة تبني الأساس قبل التخصص."
              badge="ابدأ من هنا"
              BadgeIcon={Flag}
            />

            <div className="flex flex-wrap justify-center gap-4 sm:gap-5">
              {FOUNDATION.map((course, index) => (
                <div key={course.id} className="flex w-full sm:w-[340px]">
                  <CourseCard course={course} index={index} onOpen={setSelected} />
                </div>
              ))}
            </div>
          </div>

          {/* ========== رابط بين المرحلتين ========== */}
          <div className="flex justify-center py-4 sm:py-6" aria-hidden="true">
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, 7, 0], scale: [1, 1.1, 1], opacity: [0.7, 1, 0.7] }
              }
              transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
              className="grid h-11 w-11 place-items-center rounded-full bg-white shadow-[0_8px_20px_-10px_rgba(45,20,105,0.4)] ring-4 ring-[#F2ECFC]"
              style={{ color: C.purple }}
            >
              <ChevronsDown size={22} strokeWidth={2.6} />
            </motion.div>
          </div>

          {/* ========== المرحلة الثانية: المسارات المتخصصة (3 ثم 2) ========== */}
      {/* ========== المرحلة الثانية: المسارات المتخصصة (3 ثم 2) ========== */}
<div className="mx-auto w-full lg:w-[90%] max-w-[1500px] sm:rounded-[28px] sm:border sm:border-[#E6DDF6] sm:bg-white/60 sm:p-8 lg:p-10 sm:shadow-[0_22px_48px_-32px_rgba(45,20,105,0.28)]">
  <StageHeader
    number="2"
    label="المرحلة الثانية"
    title="مرحلة المسارات المتخصصة"
    subtitle="5 مجالات لتخصص طفلك في اللي بيحبه."
    badge="بعد التأسيس"
    BadgeIcon={Rocket}
  />

  <div className="flex flex-wrap justify-center gap-4 sm:gap-5 lg:gap-6">
    {SPECIALIZED.map((course, index) => (
      <div
        key={course.id}
        className="flex w-full sm:w-[calc((100%_-_1.25rem)/2)] lg:w-[calc((100%_-_3rem)/3)]"
      >
        <CourseCard course={course} index={index % 3} onOpen={setSelected} />
      </div>
    ))}
  </div>
</div>
        </div>
      </section>

      <AnimatePresence>
        {selected && (
          <CourseModal key={selected.id} course={selected} onClose={closeModal} />
        )}
      </AnimatePresence>

      <Values />
    </>
  );
};

export default Tracks;