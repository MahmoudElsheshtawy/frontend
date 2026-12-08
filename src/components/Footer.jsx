import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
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
const FACEBOOK_LINK = "https://www.facebook.com/share/1AfSq4jBfw";
const EMAIL = "ahdacademy123321@gmail.com";

/* ---------- بيانات المطوّر ---------- */
const DEV_NAME = "Mahmoud_ElSheShtawy";
const DEV_WHATSAPP_LINK = "https://wa.me/201093482958";

/* روابط سريعة: الـ id لازم يطابق id القسم في الصفحة الرئيسية */
const quickLinks = [
  { name: "رحلة التعلم", id: "journey" },
  { name: "الكورسات", id: "courses" },
  { name: "ليه عهد", id: "whyUs" },
  { name: "آراء الأهالي", id: "testimonials" },
];

/* ---------- سكرول للقسم ---------- */
const scrollToId = (id, tries = 20) => {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  if (tries > 0) setTimeout(() => scrollToId(id, tries - 1), 80);
};

/* ---------- أيقونات ---------- */
const svgProps = {
  width: 20,
  height: 20,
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
    icon: <Mail size={20} strokeWidth={2} />,
  },
].filter((c) => c.href);

const socials = [
  { name: "واتساب", href: WHATSAPP_LINK, icon: <WhatsAppIcon /> },
  { name: "انستجرام", href: INSTAGRAM_LINK, icon: <InstagramIcon /> },
  { name: "فيسبوك", href: FACEBOOK_LINK, icon: <FacebookIcon /> },
].filter((s) => s.href);

/* ---------- اللوجو ---------- */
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
  const src = assets?.logowhite;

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
  <h3 className="text-[18px] font-black text-white">{children}</h3>
);

/* ---------- الفوتر ---------- */
const Footer = () => {
  const currentYear = new Date().getFullYear();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const handleQuickLink = (e, id) => {
    e.preventDefault();
    if (pathname !== "/") navigate("/");
    setTimeout(() => scrollToId(id), pathname === "/" ? 0 : 100);
  };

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

            <p className="mt-5 text-[17px] font-black text-[#F5B82E]">
              وعهدنا أن نبني الجيل القادم
            </p>

            <p className="mt-2 max-w-sm text-[15px] font-semibold leading-[2] text-white/80">
              في عهد أكاديمي، طفلك مش بس بيتعلّم يكتب كود — بيتعلّم يفكّر،
              يبدع، ويكبر بقيمة.
            </p>
          </div>

          {/* العمود الثاني: روابط سريعة */}
          <div>
            <ColTitle>روابط سريعة</ColTitle>
            <ul className="mt-5 flex flex-col gap-4">
              {quickLinks.map((l) => (
                <li key={l.id}>
                  <a
                    href={`/#${l.id}`}
                    onClick={(e) => handleQuickLink(e, l.id)}
                    className="text-[15px] font-semibold text-white/80 transition-colors duration-300 hover:text-[#F5B82E]"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* العمود الثالث: تواصل معنا */}
          <div>
            <ColTitle>تواصل معنا</ColTitle>

            <ul className="mt-5 flex flex-col gap-4">
              {contacts.map((c) => (
                <li key={c.key}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2.5 text-[15px] font-semibold text-white/80 transition-colors duration-300 hover:text-white"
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
                  className="grid h-[44px] w-[44px] place-items-center rounded-full bg-white/10 text-white transition-colors duration-300 hover:bg-[#F5B82E] hover:text-[#2D1469]"
                >
                  {s.icon}
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* الحقوق (يمين) + كريتيد باي (شمال) */}
        <div className="mt-10 flex flex-col items-center gap-3 border-t border-white/10 pt-6 text-center sm:flex-row sm:justify-between sm:text-start">
          <p className="text-sm font-bold text-white/70">
            © {currentYear} عهد أكاديمي — جميع الحقوق محفوظة
          </p>

          <p dir="ltr" className="text-sm font-bold text-white/70">
            Created by{" "}
            <a
              href={DEV_WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="font-black text-[#F5B82E] transition-colors duration-300 hover:text-white"
            >
              : {DEV_NAME}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;