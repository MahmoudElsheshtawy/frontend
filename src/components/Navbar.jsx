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

const FONT = "'Cairo', 'Segoe UI', Tahoma, sans-serif";
const EASE = [0.25, 0.1, 0.25, 1];
const NAV_HEIGHT = 72; // ارتفاع النافبار الثابت
const WHATSAPP_NUMBER = "201121360736"; // رقم استقبال الطلبات (صيغة دولية)

/* =====================================================
   تحميل خط Cairo بدري (قبل أول رندر) عشان ميظهرش رفيع بعد الريفرش
===================================================== */
if (typeof document !== "undefined" && !document.getElementById("cairo-font-link")) {
  const head = document.head;

  const pc1 = document.createElement("link");
  pc1.rel = "preconnect";
  pc1.href = "https://fonts.googleapis.com";
  head.appendChild(pc1);

  const pc2 = document.createElement("link");
  pc2.rel = "preconnect";
  pc2.href = "https://fonts.gstatic.com";
  pc2.crossOrigin = "anonymous";
  head.appendChild(pc2);

  const css = document.createElement("link");
  css.id = "cairo-font-link";
  css.rel = "stylesheet";
  css.href =
    "https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap";
  head.appendChild(css);
}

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
  { iso: "YE", group: "الخليج العربي", name: "اليمن", dial: "967", min: 9, max: 9, ph: "712345678" },

  { iso: "JO", group: "بلاد الشام والعراق", name: "الأردن", dial: "962", min: 9, max: 9, ph: "790000000" },
  { iso: "LB", group: "بلاد الشام والعراق", name: "لبنان", dial: "961", min: 7, max: 8, ph: "71123456" },
  { iso: "SY", group: "بلاد الشام والعراق", name: "سوريا", dial: "963", min: 9, max: 9, ph: "944444444" },
  { iso: "IQ", group: "بلاد الشام والعراق", name: "العراق", dial: "964", min: 10, max: 10, ph: "7701234567" },
  { iso: "PS", group: "بلاد الشام والعراق", name: "فلسطين", dial: "970", min: 9, max: 9, ph: "597123456" },

  { iso: "LY", group: "أفريقيا العربية", name: "ليبيا", dial: "218", min: 9, max: 10, ph: "912345678" },
  { iso: "SD", group: "أفريقيا العربية", name: "السودان", dial: "249", min: 9, max: 9, ph: "912345678" },
  { iso: "SS", group: "أفريقيا العربية", name: "جنوب السودان", dial: "211", min: 9, max: 9, ph: "912345678" },
  { iso: "TN", group: "أفريقيا العربية", name: "تونس", dial: "216", min: 8, max: 8, ph: "21234567" },
  { iso: "DZ", group: "أفريقيا العربية", name: "الجزائر", dial: "213", min: 9, max: 9, ph: "551234567" },
  { iso: "MA", group: "أفريقيا العربية", name: "المغرب", dial: "212", min: 9, max: 9, ph: "612345678" },
  { iso: "MR", group: "أفريقيا العربية", name: "موريتانيا", dial: "222", min: 8, max: 8, ph: "22345678" },
  { iso: "SO", group: "أفريقيا العربية", name: "الصومال", dial: "252", min: 7, max: 9, ph: "612345678" },
  { iso: "DJ", group: "أفريقيا العربية", name: "جيبوتي", dial: "253", min: 8, max: 8, ph: "77123456" },
  { iso: "KM", group: "أفريقيا العربية", name: "جزر القمر", dial: "269", min: 7, max: 7, ph: "3212345" },

  { iso: "NG", group: "أفريقيا", name: "نيجيريا", dial: "234", min: 8, max: 10, ph: "8012345678" },
  { iso: "ET", group: "أفريقيا", name: "إثيوبيا", dial: "251", min: 9, max: 9, ph: "911234567" },
  { iso: "KE", group: "أفريقيا", name: "كينيا", dial: "254", min: 9, max: 9, ph: "712345678" },
  { iso: "ZA", group: "أفريقيا", name: "جنوب أفريقيا", dial: "27", min: 9, max: 9, ph: "821234567" },
  { iso: "GH", group: "أفريقيا", name: "غانا", dial: "233", min: 9, max: 9, ph: "231234567" },
  { iso: "TZ", group: "أفريقيا", name: "تنزانيا", dial: "255", min: 9, max: 9, ph: "621234567" },
  { iso: "UG", group: "أفريقيا", name: "أوغندا", dial: "256", min: 9, max: 9, ph: "712345678" },
  { iso: "SN", group: "أفريقيا", name: "السنغال", dial: "221", min: 9, max: 9, ph: "701234567" },
  { iso: "CI", group: "أفريقيا", name: "ساحل العاج", dial: "225", min: 10, max: 10, ph: "0123456789" },
  { iso: "CM", group: "أفريقيا", name: "الكاميرون", dial: "237", min: 9, max: 9, ph: "671234567" },
  { iso: "ML", group: "أفريقيا", name: "مالي", dial: "223", min: 8, max: 8, ph: "65012345" },
  { iso: "NE", group: "أفريقيا", name: "النيجر", dial: "227", min: 8, max: 8, ph: "93123456" },
  { iso: "TD", group: "أفريقيا", name: "تشاد", dial: "235", min: 8, max: 8, ph: "63012345" },
  { iso: "BF", group: "أفريقيا", name: "بوركينا فاسو", dial: "226", min: 8, max: 8, ph: "70123456" },
  { iso: "AO", group: "أفريقيا", name: "أنغولا", dial: "244", min: 9, max: 9, ph: "923123456" },
  { iso: "MZ", group: "أفريقيا", name: "موزمبيق", dial: "258", min: 9, max: 9, ph: "821234567" },
  { iso: "ZM", group: "أفريقيا", name: "زامبيا", dial: "260", min: 9, max: 9, ph: "955123456" },
  { iso: "ZW", group: "أفريقيا", name: "زيمبابوي", dial: "263", min: 9, max: 9, ph: "712345678" },
  { iso: "MW", group: "أفريقيا", name: "مالاوي", dial: "265", min: 7, max: 9, ph: "991234567" },
  { iso: "MG", group: "أفريقيا", name: "مدغشقر", dial: "261", min: 9, max: 9, ph: "321234567" },
  { iso: "RW", group: "أفريقيا", name: "رواندا", dial: "250", min: 9, max: 9, ph: "720123456" },
  { iso: "BI", group: "أفريقيا", name: "بوروندي", dial: "257", min: 8, max: 8, ph: "79561234" },
  { iso: "BJ", group: "أفريقيا", name: "بنين", dial: "229", min: 8, max: 8, ph: "90011234" },
  { iso: "TG", group: "أفريقيا", name: "توغو", dial: "228", min: 8, max: 8, ph: "90112345" },
  { iso: "SL", group: "أفريقيا", name: "سيراليون", dial: "232", min: 8, max: 8, ph: "25123456" },
  { iso: "LR", group: "أفريقيا", name: "ليبيريا", dial: "231", min: 7, max: 9, ph: "770123456" },
  { iso: "GN", group: "أفريقيا", name: "غينيا", dial: "224", min: 9, max: 9, ph: "601123456" },
  { iso: "GM", group: "أفريقيا", name: "غامبيا", dial: "220", min: 7, max: 7, ph: "3012345" },
  { iso: "GW", group: "أفريقيا", name: "غينيا بيساو", dial: "245", min: 7, max: 9, ph: "955012345" },
  { iso: "CV", group: "أفريقيا", name: "الرأس الأخضر", dial: "238", min: 7, max: 7, ph: "9911234" },
  { iso: "ST", group: "أفريقيا", name: "ساو تومي وبرينسيبي", dial: "239", min: 7, max: 7, ph: "9812345" },
  { iso: "GQ", group: "أفريقيا", name: "غينيا الاستوائية", dial: "240", min: 9, max: 9, ph: "222123456" },
  { iso: "GA", group: "أفريقيا", name: "الغابون", dial: "241", min: 7, max: 8, ph: "06031234" },
  { iso: "CG", group: "أفريقيا", name: "الكونغو", dial: "242", min: 9, max: 9, ph: "061234567" },
  { iso: "CD", group: "أفريقيا", name: "الكونغو الديمقراطية", dial: "243", min: 9, max: 9, ph: "991234567" },
  { iso: "CF", group: "أفريقيا", name: "أفريقيا الوسطى", dial: "236", min: 8, max: 8, ph: "70012345" },
  { iso: "ER", group: "أفريقيا", name: "إريتريا", dial: "291", min: 7, max: 7, ph: "7123456" },
  { iso: "BW", group: "أفريقيا", name: "بوتسوانا", dial: "267", min: 7, max: 8, ph: "71234567" },
  { iso: "NA", group: "أفريقيا", name: "ناميبيا", dial: "264", min: 8, max: 9, ph: "811234567" },
  { iso: "SZ", group: "أفريقيا", name: "إسواتيني", dial: "268", min: 8, max: 8, ph: "76123456" },
  { iso: "LS", group: "أفريقيا", name: "ليسوتو", dial: "266", min: 8, max: 8, ph: "50123456" },
  { iso: "MU", group: "أفريقيا", name: "موريشيوس", dial: "230", min: 7, max: 8, ph: "52512345" },
  { iso: "SC", group: "أفريقيا", name: "سيشل", dial: "248", min: 7, max: 7, ph: "2510123" },

  { iso: "GB", group: "أوروبا", name: "المملكة المتحدة", dial: "44", min: 10, max: 10, ph: "7400123456" },
  { iso: "DE", group: "أوروبا", name: "ألمانيا", dial: "49", min: 10, max: 11, ph: "15123456789" },
  { iso: "FR", group: "أوروبا", name: "فرنسا", dial: "33", min: 9, max: 9, ph: "612345678" },
  { iso: "IT", group: "أوروبا", name: "إيطاليا", dial: "39", min: 9, max: 10, ph: "3123456789" },
  { iso: "ES", group: "أوروبا", name: "إسبانيا", dial: "34", min: 9, max: 9, ph: "612345678" },
  { iso: "PT", group: "أوروبا", name: "البرتغال", dial: "351", min: 9, max: 9, ph: "912345678" },
  { iso: "NL", group: "أوروبا", name: "هولندا", dial: "31", min: 9, max: 9, ph: "612345678" },
  { iso: "BE", group: "أوروبا", name: "بلجيكا", dial: "32", min: 8, max: 9, ph: "470123456" },
  { iso: "CH", group: "أوروبا", name: "سويسرا", dial: "41", min: 9, max: 9, ph: "781234567" },
  { iso: "AT", group: "أوروبا", name: "النمسا", dial: "43", min: 10, max: 11, ph: "664123456" },
  { iso: "SE", group: "أوروبا", name: "السويد", dial: "46", min: 7, max: 10, ph: "701234567" },
  { iso: "NO", group: "أوروبا", name: "النرويج", dial: "47", min: 8, max: 8, ph: "40612345" },
  { iso: "DK", group: "أوروبا", name: "الدنمارك", dial: "45", min: 8, max: 8, ph: "20123456" },
  { iso: "FI", group: "أوروبا", name: "فنلندا", dial: "358", min: 9, max: 10, ph: "412345678" },
  { iso: "IE", group: "أوروبا", name: "أيرلندا", dial: "353", min: 9, max: 9, ph: "850123456" },
  { iso: "IS", group: "أوروبا", name: "أيسلندا", dial: "354", min: 7, max: 7, ph: "6111234" },
  { iso: "PL", group: "أوروبا", name: "بولندا", dial: "48", min: 9, max: 9, ph: "512345678" },
  { iso: "CZ", group: "أوروبا", name: "التشيك", dial: "420", min: 9, max: 9, ph: "601123456" },
  { iso: "SK", group: "أوروبا", name: "سلوفاكيا", dial: "421", min: 9, max: 9, ph: "912123456" },
  { iso: "HU", group: "أوروبا", name: "المجر", dial: "36", min: 9, max: 9, ph: "201234567" },
  { iso: "RO", group: "أوروبا", name: "رومانيا", dial: "40", min: 9, max: 9, ph: "712034567" },
  { iso: "BG", group: "أوروبا", name: "بلغاريا", dial: "359", min: 8, max: 9, ph: "48123456" },
  { iso: "GR", group: "أوروبا", name: "اليونان", dial: "30", min: 10, max: 10, ph: "6912345678" },
  { iso: "RU", group: "أوروبا", name: "روسيا", dial: "7", min: 10, max: 10, ph: "9123456789" },
  { iso: "UA", group: "أوروبا", name: "أوكرانيا", dial: "380", min: 9, max: 9, ph: "501234567" },
  { iso: "BY", group: "أوروبا", name: "بيلاروسيا", dial: "375", min: 9, max: 9, ph: "291234567" },
  { iso: "MD", group: "أوروبا", name: "مولدوفا", dial: "373", min: 8, max: 8, ph: "62112345" },
  { iso: "RS", group: "أوروبا", name: "صربيا", dial: "381", min: 8, max: 9, ph: "601234567" },
  { iso: "HR", group: "أوروبا", name: "كرواتيا", dial: "385", min: 8, max: 9, ph: "912345678" },
  { iso: "SI", group: "أوروبا", name: "سلوفينيا", dial: "386", min: 8, max: 8, ph: "31234567" },
  { iso: "BA", group: "أوروبا", name: "البوسنة والهرسك", dial: "387", min: 8, max: 8, ph: "61123456" },
  { iso: "ME", group: "أوروبا", name: "الجبل الأسود", dial: "382", min: 8, max: 8, ph: "67622901" },
  { iso: "MK", group: "أوروبا", name: "مقدونيا الشمالية", dial: "389", min: 8, max: 8, ph: "72345678" },
  { iso: "AL", group: "أوروبا", name: "ألبانيا", dial: "355", min: 9, max: 9, ph: "662123456" },
  { iso: "XK", group: "أوروبا", name: "كوسوفو", dial: "383", min: 8, max: 8, ph: "43201234" },
  { iso: "LT", group: "أوروبا", name: "ليتوانيا", dial: "370", min: 8, max: 8, ph: "61234567" },
  { iso: "LV", group: "أوروبا", name: "لاتفيا", dial: "371", min: 8, max: 8, ph: "21234567" },
  { iso: "EE", group: "أوروبا", name: "إستونيا", dial: "372", min: 7, max: 8, ph: "51234567" },
  { iso: "LU", group: "أوروبا", name: "لوكسمبورغ", dial: "352", min: 9, max: 9, ph: "628123456" },
  { iso: "MT", group: "أوروبا", name: "مالطا", dial: "356", min: 8, max: 8, ph: "96961234" },
  { iso: "CY", group: "أوروبا", name: "قبرص", dial: "357", min: 8, max: 8, ph: "96123456" },
  { iso: "AD", group: "أوروبا", name: "أندورا", dial: "376", min: 6, max: 6, ph: "312345" },
  { iso: "MC", group: "أوروبا", name: "موناكو", dial: "377", min: 8, max: 9, ph: "612345678" },
  { iso: "LI", group: "أوروبا", name: "ليختنشتاين", dial: "423", min: 7, max: 9, ph: "6601234" },
  { iso: "SM", group: "أوروبا", name: "سان مارينو", dial: "378", min: 6, max: 10, ph: "66661212" },

  { iso: "TR", group: "آسيا", name: "تركيا", dial: "90", min: 10, max: 10, ph: "5012345678" },
  { iso: "IR", group: "آسيا", name: "إيران", dial: "98", min: 10, max: 10, ph: "9123456789" },
  { iso: "AF", group: "آسيا", name: "أفغانستان", dial: "93", min: 9, max: 9, ph: "701234567" },
  { iso: "PK", group: "آسيا", name: "باكستان", dial: "92", min: 10, max: 10, ph: "3012345678" },
  { iso: "IN", group: "آسيا", name: "الهند", dial: "91", min: 10, max: 10, ph: "9123456789" },
  { iso: "BD", group: "آسيا", name: "بنغلاديش", dial: "880", min: 10, max: 10, ph: "1812345678" },
  { iso: "LK", group: "آسيا", name: "سريلانكا", dial: "94", min: 9, max: 9, ph: "712345678" },
  { iso: "NP", group: "آسيا", name: "نيبال", dial: "977", min: 10, max: 10, ph: "9812345678" },
  { iso: "BT", group: "آسيا", name: "بوتان", dial: "975", min: 8, max: 8, ph: "17123456" },
  { iso: "MV", group: "آسيا", name: "جزر المالديف", dial: "960", min: 7, max: 7, ph: "7712345" },
  { iso: "CN", group: "آسيا", name: "الصين", dial: "86", min: 11, max: 11, ph: "13123456789" },
  { iso: "JP", group: "آسيا", name: "اليابان", dial: "81", min: 10, max: 10, ph: "9012345678" },
  { iso: "KR", group: "آسيا", name: "كوريا الجنوبية", dial: "82", min: 9, max: 10, ph: "1012345678" },
  { iso: "MN", group: "آسيا", name: "منغوليا", dial: "976", min: 8, max: 8, ph: "88123456" },
  { iso: "TW", group: "آسيا", name: "تايوان", dial: "886", min: 9, max: 9, ph: "912345678" },
  { iso: "HK", group: "آسيا", name: "هونغ كونغ", dial: "852", min: 8, max: 8, ph: "51234567" },
  { iso: "MO", group: "آسيا", name: "ماكاو", dial: "853", min: 8, max: 8, ph: "66123456" },
  { iso: "TH", group: "آسيا", name: "تايلاند", dial: "66", min: 9, max: 9, ph: "812345678" },
  { iso: "VN", group: "آسيا", name: "فيتنام", dial: "84", min: 9, max: 10, ph: "912345678" },
  { iso: "LA", group: "آسيا", name: "لاوس", dial: "856", min: 9, max: 10, ph: "2023123456" },
  { iso: "KH", group: "آسيا", name: "كمبوديا", dial: "855", min: 8, max: 9, ph: "91234567" },
  { iso: "MM", group: "آسيا", name: "ميانمار", dial: "95", min: 7, max: 10, ph: "912345678" },
  { iso: "MY", group: "آسيا", name: "ماليزيا", dial: "60", min: 9, max: 10, ph: "123456789" },
  { iso: "SG", group: "آسيا", name: "سنغافورة", dial: "65", min: 8, max: 8, ph: "81234567" },
  { iso: "ID", group: "آسيا", name: "إندونيسيا", dial: "62", min: 9, max: 12, ph: "812345678" },
  { iso: "PH", group: "آسيا", name: "الفلبين", dial: "63", min: 10, max: 10, ph: "9171234567" },
  { iso: "BN", group: "آسيا", name: "بروناي", dial: "673", min: 7, max: 7, ph: "7123456" },
  { iso: "TL", group: "آسيا", name: "تيمور الشرقية", dial: "670", min: 8, max: 8, ph: "77212345" },
  { iso: "KZ", group: "آسيا", name: "كازاخستان", dial: "7", min: 10, max: 10, ph: "7012345678" },
  { iso: "UZ", group: "آسيا", name: "أوزبكستان", dial: "998", min: 9, max: 9, ph: "901234567" },
  { iso: "TM", group: "آسيا", name: "تركمانستان", dial: "993", min: 8, max: 8, ph: "66123456" },
  { iso: "TJ", group: "آسيا", name: "طاجيكستان", dial: "992", min: 9, max: 9, ph: "917123456" },
  { iso: "KG", group: "آسيا", name: "قيرغيزستان", dial: "996", min: 9, max: 9, ph: "700123456" },
  { iso: "GE", group: "آسيا", name: "جورجيا", dial: "995", min: 9, max: 9, ph: "555123456" },
  { iso: "AM", group: "آسيا", name: "أرمينيا", dial: "374", min: 8, max: 8, ph: "77123456" },
  { iso: "AZ", group: "آسيا", name: "أذربيجان", dial: "994", min: 9, max: 9, ph: "401234567" },

  { iso: "US", group: "الأمريكتان", name: "الولايات المتحدة", dial: "1", min: 10, max: 10, ph: "2015550123" },
  { iso: "CA", group: "الأمريكتان", name: "كندا", dial: "1", min: 10, max: 10, ph: "4165551234" },
  { iso: "MX", group: "الأمريكتان", name: "المكسيك", dial: "52", min: 10, max: 10, ph: "2221234567" },
  { iso: "GT", group: "الأمريكتان", name: "غواتيمالا", dial: "502", min: 8, max: 8, ph: "51234567" },
  { iso: "BZ", group: "الأمريكتان", name: "بيليز", dial: "501", min: 7, max: 7, ph: "6221234" },
  { iso: "SV", group: "الأمريكتان", name: "السلفادور", dial: "503", min: 8, max: 8, ph: "70123456" },
  { iso: "HN", group: "الأمريكتان", name: "هندوراس", dial: "504", min: 8, max: 8, ph: "91234567" },
  { iso: "NI", group: "الأمريكتان", name: "نيكاراغوا", dial: "505", min: 8, max: 8, ph: "81234567" },
  { iso: "CR", group: "الأمريكتان", name: "كوستاريكا", dial: "506", min: 8, max: 8, ph: "83123456" },
  { iso: "PA", group: "الأمريكتان", name: "بنما", dial: "507", min: 7, max: 8, ph: "61234567" },
  { iso: "CU", group: "الأمريكتان", name: "كوبا", dial: "53", min: 8, max: 8, ph: "51234567" },
  { iso: "DO", group: "الأمريكتان", name: "الدومينيكان", dial: "1", min: 10, max: 10, ph: "8092345678" },
  { iso: "HT", group: "الأمريكتان", name: "هايتي", dial: "509", min: 8, max: 8, ph: "34101234" },
  { iso: "JM", group: "الأمريكتان", name: "جامايكا", dial: "1", min: 10, max: 10, ph: "8765551234" },
  { iso: "TT", group: "الأمريكتان", name: "ترينيداد وتوباغو", dial: "1", min: 10, max: 10, ph: "8682345678" },
  { iso: "CO", group: "الأمريكتان", name: "كولومبيا", dial: "57", min: 10, max: 10, ph: "3012345678" },
  { iso: "VE", group: "الأمريكتان", name: "فنزويلا", dial: "58", min: 10, max: 10, ph: "4121234567" },
  { iso: "EC", group: "الأمريكتان", name: "الإكوادور", dial: "593", min: 9, max: 9, ph: "991234567" },
  { iso: "PE", group: "الأمريكتان", name: "بيرو", dial: "51", min: 9, max: 9, ph: "912345678" },
  { iso: "BO", group: "الأمريكتان", name: "بوليفيا", dial: "591", min: 8, max: 8, ph: "71234567" },
  { iso: "BR", group: "الأمريكتان", name: "البرازيل", dial: "55", min: 10, max: 11, ph: "11912345678" },
  { iso: "CL", group: "الأمريكتان", name: "تشيلي", dial: "56", min: 9, max: 9, ph: "912345678" },
  { iso: "AR", group: "الأمريكتان", name: "الأرجنتين", dial: "54", min: 10, max: 11, ph: "1123456789" },
  { iso: "UY", group: "الأمريكتان", name: "أوروغواي", dial: "598", min: 8, max: 9, ph: "94231234" },
  { iso: "PY", group: "الأمريكتان", name: "باراغواي", dial: "595", min: 9, max: 9, ph: "961456789" },
  { iso: "GY", group: "الأمريكتان", name: "غيانا", dial: "592", min: 7, max: 7, ph: "6091234" },
  { iso: "SR", group: "الأمريكتان", name: "سورينام", dial: "597", min: 6, max: 7, ph: "7412345" },

  { iso: "AU", group: "أوقيانوسيا", name: "أستراليا", dial: "61", min: 9, max: 9, ph: "412345678" },
  { iso: "NZ", group: "أوقيانوسيا", name: "نيوزيلندا", dial: "64", min: 8, max: 10, ph: "211234567" },
  { iso: "FJ", group: "أوقيانوسيا", name: "فيجي", dial: "679", min: 7, max: 7, ph: "7012345" },
  { iso: "PG", group: "أوقيانوسيا", name: "بابوا غينيا الجديدة", dial: "675", min: 8, max: 8, ph: "70123456" },
  { iso: "WS", group: "أوقيانوسيا", name: "ساموا", dial: "685", min: 7, max: 7, ph: "7212345" },
  { iso: "TO", group: "أوقيانوسيا", name: "تونغا", dial: "676", min: 5, max: 7, ph: "7715123" },
  { iso: "SB", group: "أوقيانوسيا", name: "جزر سليمان", dial: "677", min: 7, max: 7, ph: "7412345" },
  { iso: "VU", group: "أوقيانوسيا", name: "فانواتو", dial: "678", min: 7, max: 7, ph: "5912345" },
];

const GROUPS = ["مصر", "الخليج العربي", "بلاد الشام والعراق", "أفريقيا العربية", "أفريقيا", "أوروبا", "آسيا", "الأمريكتان", "أوقيانوسيا"];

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
  const [fontReady, setFontReady] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  /* نستنى خط Cairo يتحمّل قبل ما نظهر النافبار (بحد أقصى 1.2 ثانية) */
  useEffect(() => {
    let alive = true;
    const done = () => alive && setFontReady(true);

    const timer = setTimeout(done, 1200);

    if (typeof document !== "undefined" && document.fonts && document.fonts.load) {
      Promise.all([
        document.fonts.load("500 16px Cairo"),
        document.fonts.load("800 16px Cairo"),
        document.fonts.load("900 16px Cairo"),
      ])
        .then(() => document.fonts.ready)
        .then(() => {
          clearTimeout(timer);
          done();
        })
        .catch(() => {
          clearTimeout(timer);
          done();
        });
    } else {
      clearTimeout(timer);
      done();
    }

    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, []);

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
    "whitespace-nowrap text-[15px] font-extrabold text-[#1F1637] transition-colors duration-300 hover:text-[#E3A008] xl:text-[18px]";

  return (
    <div dir="rtl" style={{ fontFamily: FONT }} className="h-[72px]">
      {/* Navbar */}
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-white shadow-[0_8px_24px_-18px_rgba(45,20,105,0.35)]"
            : "bg-transparent"
        }`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className={`mx-auto flex h-[72px] max-w-[1390px] items-center justify-between gap-2 px-3 transition-opacity duration-300 min-[400px]:px-4 sm:gap-4 sm:px-7 ${
            fontReady ? "opacity-100" : "opacity-0"
          }`}
        >
          {/* اللوجو (يمين) - ديسكتوب: يتحرك 10px يمين */}
          <div className="flex shrink-0 items-center lg:translate-x-[10px]">
            <Link to="/" onClick={scrollToTop} className="flex items-center">
              <img
                src={assets.logoooooooooo}
                alt="عهد أكاديمي"
                className="h-auto w-[124px] object-contain min-[400px]:w-[120px] sm:w-[140px] lg:w-[150px] xl:w-[160px]"
              />
            </Link>
          </div>

          {/* شمال: الروابط + زرار التسجيل + المنيو (موبايل)
              الترتيب في RTL: أول عنصر = أيمن. فالزرار الأخير هو أقصى الشمال.
              ديسكتوب: المجموعة كلها تتحرك 60px شمال (قلّل الرقم لو عايزها يمين أكتر) */}
         <div className=" flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5 lg:translate-x-16 lg:gap-6 xl:gap-">            {/* روابط الديسكتوب */}
            <ul className=" hidden min-w-0 items-center gap-4 lg:flex xl:gap-8">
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

            {/* زرار التسجيل */}
            <button
              type="button"
              onClick={() => setShowRegister(true)}
              className="  inline-flex h-10 sm:w-36 items-center justify-center whitespace-nowrap rounded-full bg-[#F5B82E] px-4 text-[13px] font-black text-[#2D1469] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_22px_-12px_rgba(245,184,46,0.9)] min-[400px]:px-5 sm:h-11 sm:px-6 sm:text-sm"
            >
              سجّل طفلك
            </button>

            {/* زرار المنيو (موبايل) - على يسار زرار التسجيل */}
            <button
              type="button"
              aria-label="فتح القائمة"
              onClick={() => setShowSidebar(true)}
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-white/80 text-[#1F1637] shadow-[0_4px_12px_-6px_rgba(45,20,105,0.35)] transition-colors hover:bg-[#F5F1FB] lg:hidden"
            >
              <Menu size={22} strokeWidth={2.4} />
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
          <div className="flex items-center justify-between border-b border-[#EDE6F8] px-4 py-4 min-[400px]:px-5">
            <img src={assets.logoooooooooo} alt="عهد أكاديمي" className="h-auto w-[7rem] object-contain" />
            <button
              type="button"
              aria-label="إغلاق القائمة"
              onClick={() => setShowSidebar(false)}
              className="grid h-10 w-10 place-items-center rounded-full bg-[#F5F1FB] text-[#2D1469] transition-colors hover:bg-[#EDE6F8]"
            >
              <X size={20} />
            </button>
          </div>

          <nav className="flex flex-col gap-1.5 px-4 py-5 min-[400px]:px-5">
            {links.map((item) => (
              <button
                key={item.name}
                type="button"
                onClick={() => goToSection(item)}
                className="rounded-2xl px-4 py-3 text-start text-[17px] font-extrabold text-[#1F1637] transition-colors duration-200 hover:bg-[#F5F1FB] hover:text-[#2D1469]"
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
                className={`rounded-2xl px-4 py-3 text-start text-[17px] font-extrabold transition-colors duration-200 hover:bg-[#F5F1FB] hover:text-[#2D1469] ${
                  pathname === item.to ? "bg-[#F5F1FB] text-[#2D1469]" : "text-[#1F1637]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto px-4 pb-[max(1.5rem,env(safe-area-inset-bottom))] min-[400px]:px-5">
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