import React, { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

/* ---------- بيانات الأكاديمية (عدّلها براحتك) ---------- */
const WHATSAPP_NUMBER = "01121360736";
const WHATSAPP_LINK = "https://wa.me/201121360736";
const INSTAGRAM_HANDLE = "3hd_academy";
const INSTAGRAM_LINK = "https://instagram.com/3hd_academy";
const FACEBOOK_NAME = "عهد أكاديمي";
const FACEBOOK_LINK = "#"; // ضع رابط صفحة الفيسبوك
const EMAIL = "info@ahd-academy.com";

/* روابط سريعة: غيّر الـ id لو أسماء الأقسام عندك مختلفة */
const quickLinks = [
  { name: "رحلة التعلم", to: "/#journey" },
  { name: "الكورسات", to: "/#courses" },
  { name: "ليه عهد", to: "/#whyUs" },
  { name: "آراء الأهالي", to: "/#testimonials" },
];

/* ---------- أيقونات ---------- */
const svgProps = {
  width: 18,
  height: 18,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
};

const WhatsAppIcon = () => (
  <svg {...svgProps}>
    <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
    <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
  </svg>
);

const InstagramIcon = () => (
  <svg {...svgProps}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);

const FacebookIcon = () => (
  <svg {...svgProps}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

/* ---------- بيانات التواصل ---------- */
const contacts = [
  {
    key: "whatsapp",
    label: "واتساب:",
    value: WHATSAPP_NUMBER,
    ltr: true,
    href: WHATSAPP_LINK,
    icon: <WhatsAppIcon />,
  },
  {
    key: "instagram",
    label: "إنستجرام:",
    value: `@${INSTAGRAM_HANDLE}`,
    ltr: true,
    href: INSTAGRAM_LINK,
    icon: <InstagramIcon />,
  },
  {
    key: "facebook",
    label: "فيسبوك:",
    value: FACEBOOK_NAME,
    href: FACEBOOK_LINK,
    icon: <FacebookIcon />,
  },
  {
    key: "email",
    label: "الإيميل:",
    value: EMAIL,
    ltr: true,
    href: `mailto:${EMAIL}`,
    icon: <Mail size={18} strokeWidth={2} />,
  },
];

const socials = [
  { name: "واتساب", href: WHATSAPP_LINK, icon: <WhatsAppIcon /> },
  { name: "انستجرام", href: INSTAGRAM_LINK, icon: <InstagramIcon /> },
  { name: "فيسبوك", href: FACEBOOK_LINK, icon: <FacebookIcon /> },
];

/* ---------- اللوجو ----------
   بيستخدم صورة اللوجو من الـ assets، ولو الصورة مش موجودة أو فشلت
   في التحميل بيظهر لوجو SVG بديل بنفس الشكل */
const FallbackLogo = () => (
  <span className="inline-flex items-center gap-2" dir="rtl" aria-label="عهد أكاديمي">
    <svg viewBox="0 0 48 48" className="h-10 w-10" aria-hidden="true">
      <path
        d="M7 41 20.5 9.5Q24 3 27.5 9.5L41 41H32L24 23 16 41Z"
        fill="#FFFFFF"
      />
      <path d="M34 36.5 39.5 33l4 6.5-5.5 3.5Z" fill="#F5B82E" />
    </svg>
    <span className="text-[26px] font-black leading-none text-white">
      عهد أكاديمي
    </span>
  </span>
);

const Logo = () => {
  const [failed, setFailed] = useState(false);
  const src = assets?.logoooooooooo;

  if (!src || failed) return <FallbackLogo />;

  return (
    <img
      src={src}
      alt="عهد أكاديمي"
      onError={() => setFailed(true)}
      className="h-auto w-[8.5rem] object-contain"
    />
  );
};

/* ---------- عنوان عمود ---------- */
const ColTitle = ({ children }) => (
  <h3 className="text-[15px] font-extrabold text-white">{children}</h3>
);

/* ---------- الفوتر ---------- */
const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      dir="rtl"
      style={{ fontFamily: FONT, backgroundColor: "#1D1433" }}
      className="w-full text-white"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      <div className="mx-auto max-w-[1080px] px-5 pb-8 pt-12 sm:px-7">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: EASE }}
          className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1.1fr] lg:gap-14"
        >
          {/* العمود الأول: اللوجو + الشعار + نبذة */}
          <div>
            <Link
              to="/"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex"
              aria-label="عهد أكاديمي"
            >
              <Logo />
            </Link>

            <p className="mt-5 text-sm font-extrabold text-[#F5B82E]">
              وعهدنا أن نبني الجيل القادم
            </p>

            <p className="mt-2 max-w-sm text-[13px] font-medium leading-[2] text-white/75">
              في عهد أكاديمي، طفلك مش بس بيتعلّم يكتب كود — بيتعلّم يفكّر،
              يبدع، ويكبر بقيمة.
            </p>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div>
            <ColTitle>روابط سريعة</ColTitle>
            <ul className="mt-5 flex flex-col gap-3.5">
              {quickLinks.map((l) => (
                <li key={l.name}>
                  <Link
                    to={l.to}
                    className="text-[13px] font-medium text-white/75 transition-colors duration-300 hover:text-[#F5B82E]"
                  >
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: تواصل معنا */}
          <div>
            <ColTitle>تواصل معنا</ColTitle>

            <ul className="mt-5 flex flex-col gap-3.5">
              {contacts.map((c) => (
                <li key={c.key}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-[13px] font-medium text-white/75 transition-colors duration-300 hover:text-white"
                  >
                    <span className="shrink-0 text-white/90 transition-colors duration-300 group-hover:text-[#F5B82E]">
                      {c.icon}
                    </span>
                    <span>
                      {c.label}{" "}
                      <span dir={c.ltr ? "ltr" : undefined} className="inline-block">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex items-center gap-3">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className="grid h-[42px] w-[42px] place-items-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-[#F5B82E] hover:text-[#2D1469]"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* الحقوق */}
        <div className="mt-10 border-t border-white/10 pt-6 text-center">
          <p className="text-xs font-medium text-white/55">
            © {currentYear} عهد أكاديمي — جميع الحقوق محفوظة
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;