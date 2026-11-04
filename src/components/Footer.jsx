import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, MessageCircle, Code2 } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.2, 0.7, 0.2, 1];

/* ---------- بيانات الأكاديمية (عدّلها براحتك) ---------- */
const PHONE = "01000000000"; // رقم الأكاديمية
const EMAIL = "info@ahd-academy.com"; // إيميل الأكاديمية
const ADDRESS = "القاهرة، مصر";
const ACADEMY_WHATSAPP = "https://wa.me/201000000000"; // واتساب الأكاديمية

const DEV_NAME = "Mahmoud_Elsheshtawy";
const DEV_WHATSAPP = "https://wa.me/201093482958";

const socials = [
  { name: "فيسبوك", href: "#", icon: "facebook" },
  { name: "انستجرام", href: "#", icon: "instagram" },
  { name: "يوتيوب", href: "#", icon: "youtube" },
  { name: "واتساب", href: ACADEMY_WHATSAPP, icon: "whatsapp" },
];

const academyLinks = [
  { name: "الرئيسية", to: "/" },
  { name: "الكورسات", to: "/courses" },
  { name: "من نحن", to: "/about" },
  { name: "تواصل معنا", to: "/contact" },
];

const trackLinks = [
  { name: "أساسيات Scratch", to: "/courses" },
  { name: "Scratch المتقدم والذكاء الاصطناعي", to: "/courses" },
  { name: "mBlock مع Python", to: "/courses" },
  { name: "Python المتقدم", to: "/courses" },
];

const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

/* ---------- حركات الدخول ---------- */
const wrap = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.05 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
};

/* ---------- أيقونات السوشيال ---------- */
const SocialIcon = ({ type }) => {
  const common = {
    width: 18,
    height: 18,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  if (type === "facebook")
    return (
      <svg {...common}>
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );

  if (type === "instagram")
    return (
      <svg {...common}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    );

  if (type === "youtube")
    return (
      <svg {...common}>
        <rect x="2" y="5" width="20" height="14" rx="4" />
        <path d="M10 9l5 3-5 3z" fill="currentColor" />
      </svg>
    );

  return <MessageCircle size={18} strokeWidth={2} />;
};

/* ---------- عنوان عمود ---------- */
const ColTitle = ({ children }) => (
  <h3 className="relative inline-block text-lg font-extrabold text-white">
    {children}
    <span className="absolute -bottom-2 start-0 h-1 w-10 rounded-full bg-[#FFC24B]" />
  </h3>
);

/* ---------- لينك في قائمة (تغيير لون فقط عند الهافر) ---------- */
const FooterLink = ({ to, children }) => (
  <li>
    <Link
      to={to}
      onClick={scrollTop}
      className="group flex items-center gap-2.5 text-[15px] font-medium text-[#C9C5E8] transition-colors duration-300 hover:text-white"
    >
      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#5B54A8] transition-colors duration-300 group-hover:bg-[#FFC24B]" />
      {children}
    </Link>
  </li>
);

/* ---------- كارت تواصل ---------- */
const ContactItem = ({ icon: Icon, label, children, href, tone }) => {
  const Wrapper = href ? "a" : "div";
  const props = href ? { href } : {};

  return (
    <Wrapper
      {...props}
      className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition-colors duration-300 hover:bg-white/10"
    >
      <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${tone}`}>
        <Icon size={18} strokeWidth={2} />
      </span>
      <span className="min-w-0">
        <span className="block text-xs font-medium text-[#C9C5E8]">{label}</span>
        <span className="block truncate text-sm font-bold text-white">
          {children}
        </span>
      </span>
    </Wrapper>
  );
};

/* ---------- الفوتر ----------
   الألوان (من تصميم الهيرو والفوتر الجديد):
   الخلفية:  #2A2566   |  الشريط السفلي: #221D55
   النصوص:   أبيض + #C9C5E8
   مميز:     ذهبي #FFC24B + برتقالي #E24A1E
   الهافر:   بنفسجي violet-600 */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      dir="rtl"
      className="relative mt-20 overflow-hidden rounded-t-[2.5rem] bg-[#2A2566] text-white md:mt-32"
    >
      {/* خلفية زخرفية هادية */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.07)_1px,transparent_1px)] [background-size:24px_24px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -start-24 h-80 w-80 rounded-full bg-[#46408f]/40 blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -bottom-24 -end-24 h-80 w-80 rounded-full bg-[#46408f]/30 blur-3xl"
      />

      {/* المحتوى الرئيسي */}
      <motion.div
        variants={wrap}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="relative z-10 mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 pb-12 pt-14 sm:grid-cols-2 sm:px-6 md:gap-12 md:pt-16 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr] lg:px-12"
      >
        {/* العمود الأول: اللوجو + نبذة + سوشيال */}
        <motion.div variants={fadeUp} className="space-y-5">
          <Link to="/" onClick={scrollTop} className="inline-flex items-center">
            <img
              src={assets.logothreee}
              alt="أكاديمية عهد"
              className="h-auto w-[8rem] object-contain"
            />
          </Link>

          <p className="max-w-sm text-[15px] font-medium leading-loose text-[#C9C5E8]">
            أكاديمية عهد لتعليم البرمجة للأطفال — نحوّل وقت الشاشة إلى إبداع،
            ونبني جيلاً يصنع التكنولوجيا ولا يكتفي باستهلاكها.
          </p>

          <div className="flex items-center gap-2.5">
            {socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-[#E4E1F7] transition-colors duration-300 hover:bg-violet-600 hover:text-white"
              >
                <SocialIcon type={s.icon} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* العمود الثاني: الأكاديمية */}
        <motion.div variants={fadeUp} className="space-y-6">
          <ColTitle>الأكاديمية</ColTitle>
          <ul className="flex flex-col gap-3.5">
            {academyLinks.map((l) => (
              <FooterLink key={l.name} to={l.to}>
                {l.name}
              </FooterLink>
            ))}
          </ul>
        </motion.div>

        {/* العمود الثالث: المسارات */}
        <motion.div variants={fadeUp} className="space-y-6">
          <ColTitle>مساراتنا</ColTitle>
          <ul className="flex flex-col gap-3.5">
            {trackLinks.map((l) => (
              <FooterLink key={l.name} to={l.to}>
                {l.name}
              </FooterLink>
            ))}
          </ul>
        </motion.div>

        {/* العمود الرابع: تواصل معنا */}
        <motion.div variants={fadeUp} className="space-y-6">
          <ColTitle>تواصل معنا</ColTitle>
          <div className="space-y-3">
            <ContactItem
              icon={Phone}
              label="اتصل بنا"
              href={`tel:${PHONE}`}
              tone="bg-[#FFC24B]/15 text-[#FFC24B]"
            >
              <span dir="ltr" className="inline-block">
                {PHONE}
              </span>
            </ContactItem>

            <ContactItem
              icon={Mail}
              label="البريد الإلكتروني"
              href={`mailto:${EMAIL}`}
              tone="bg-violet-400/15 text-violet-300"
            >
              <span dir="ltr" className="inline-block">
                {EMAIL}
              </span>
            </ContactItem>

            <ContactItem
              icon={MapPin}
              label="العنوان"
              tone="bg-orange-400/15 text-orange-300"
            >
              {ADDRESS}
            </ContactItem>
          </div>
        </motion.div>
      </motion.div>

      {/* الفوتر الصغير: حقوق + المبرمج */}
      <div className="relative z-10 border-t border-white/10 bg-[#221D55]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 py-4 text-center sm:px-6 md:flex-row md:text-start lg:px-12">
          <p className="text-xs font-medium text-[#C9C5E8] sm:text-sm">
            © {currentYear} أكاديمية عهد. جميع الحقوق محفوظة.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 text-xs text-[#C9C5E8] sm:text-sm">
              <Code2 size={15} className="text-[#FFC24B]" />
              تطوير وبرمجة
            </span>
            <span className="text-sm font-extrabold text-[#FFC24B]">
              {DEV_NAME}
            </span>
            <a
              href={DEV_WHATSAPP}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#E24A1E] px-3.5 py-1.5 text-xs font-extrabold text-white transition-colors duration-300 hover:bg-violet-600"
            >
              <MessageCircle size={14} strokeWidth={2.4} />
              واتساب
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;