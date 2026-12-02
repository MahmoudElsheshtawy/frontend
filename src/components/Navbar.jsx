import { useState, useEffect, useRef } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const FONT = "'Cairo', sans-serif";
const NAV_HEIGHT = 72; // ارتفاع النافبار الثابت

/* روابط الأقسام (سكرول داخل الصفحة الرئيسية):
   ids   = أي id ممكن يكون على السكشن (بيجرب واحد واحد)
   match = نص من عنوان السكشن، بيدوّر بيه لو مفيش id شغال */
const links = [
  { name: "رحلة التعلم", ids: ["journey"], match: "رحلة المبرمج الصغير" },
  { name: "الكورسات", ids: ["courses"], match: "كورسات ومسارات طفلك" },
  { name: "ليه عهد", ids: ["whyUs", "why"], match: "عهد أكاديمي مختلفة" },
  { name: "آراء الأهالي", ids: ["testimonials"], match: "أولياء الأمور يقولون عنا" },
];

/* صفحات مستقلة (راوت) */
const pageLinks = [{ name: "للآباء", to: "/parents" }];

const Navbar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [hidden, setHidden] = useState(false); // true = النافبار مخفي
  const [scrolled, setScrolled] = useState(false);
  const lastY = useRef(0);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  // يختفي مع السكرول لتحت، ويظهر مع السكرول لفوق
  useEffect(() => {
    let ticking = false;

    const update = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY.current) > 8) {
        setHidden(y > lastY.current && y > 80);
        lastY.current = y;
      }
      if (y <= 10) setHidden(false); // أول الصفحة يظهر دايمًا
      setScrolled(y > 10);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () =>
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

  // يدوّر على القسم بأي id من الـ ids، ولو مفيش يدوّر على سكشن فيه النص المميز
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

  // مكان السكرول المطلوب: النافبار بيختفي لما ننزل، فمش محتاجين نسيب مسافة كبيرة
  const targetTop = (el) => {
    const top = el.getBoundingClientRect().top + window.scrollY;
    const goingDown = top > window.scrollY;
    return Math.max(top - (goingDown ? 16 : NAV_HEIGHT), 0);
  };

  // ينزل للقسم المطلوب (ولو احنا في صفحة تانية يروح للرئيسية الأول)
  const goToSection = (item) => {
    setShowSidebar(false);

    const scroll = (tries = 0) => {
      const el = findSection(item);

      if (!el) {
        if (tries < 10) setTimeout(() => scroll(tries + 1), 100); // الصفحة لسه بتتحمّل
        return;
      }

      window.scrollTo({ top: targetTop(el), behavior: "smooth" });

      // تصحيح: لو الصور أو الأنيميشن غيّروا الطول أثناء السكرول، نعدّل الوقفة
      setTimeout(() => {
        const diff = Math.abs(window.scrollY - targetTop(el));
        if (diff > 12) window.scrollTo({ top: targetTop(el), behavior: "smooth" });
      }, 900);
    };

    if (pathname === "/") {
      // ننتظر إغلاق القائمة الجانبية قبل السكرول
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
        className={`fixed inset-x-0 top-0 z-50 bg-white transition-all duration-300 ${
          scrolled ? "shadow-[0_8px_24px_-18px_rgba(45,20,105,0.35)]" : ""
        } ${hidden && !showSidebar ? "-translate-y-full" : "translate-y-0"}`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className="mx-auto flex h-[72px] max-w-[1080px] items-center justify-between gap-4 px-5 sm:px-7"
        >
          {/* Logo + tagline */}
          <div className="flex shrink-0 items-center gap-3">
            <Link to="/" onClick={scrollToTop} className="flex items-center">
              <img
                src={assets.logoooooooooo}
                alt="عهد أكاديمي"
                className="h-auto w-[7rem] object-contain md:w-[8rem]"
              />
            </Link>

            <p className="hidden w-[110px] border-s border-[#E5E0F0] ps-3 text-[11px] font-medium leading-[1.7] text-[#77718B] xl:block">
              وعهدنا أن نبني الجيل القادم
            </p>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-7 lg:flex">
            {links.map((item) => (
              <li key={item.name}>
                <button
                  type="button"
                  onClick={() => goToSection(item)}
                  className={linkClass}
                >
                  {item.name}
                </button>
              </li>
            ))}

            {pageLinks.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={scrollToTop}
                  className={`${linkClass} ${
                    pathname === item.to ? "!text-[#E3A008]" : ""
                  }`}
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            <Link
              to="/register"
              className="inline-flex h-9 items-center justify-center whitespace-nowrap rounded-full bg-[#F5B82E] px-4 text-[13px] font-black text-[#2D1469] transition duration-300 hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_22px_-12px_rgba(245,184,46,0.9)] sm:h-11 sm:px-6 sm:text-sm"
            >
              سجّل طفلك
            </Link>

            {/* Mobile Menu Toggle */}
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
          showSidebar
            ? "w-full translate-x-0 opacity-100 sm:w-80"
            : "w-0 translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center justify-between border-b border-[#EDE6F8] px-5 py-4">
            <img
              src={assets.logoooooooooo}
              alt="عهد أكاديمي"
              className="h-auto w-[7rem] object-contain"
            />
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
                  pathname === item.to
                    ? "bg-[#F5F1FB] text-[#2D1469]"
                    : "text-[#1F1637]"
                }`}
              >
                {item.name}
              </Link>
            ))}
          </nav>

          <div className="mt-auto px-5 pb-6">
            <Link
              to="/register"
              onClick={() => setShowSidebar(false)}
              className="flex h-12 items-center justify-center rounded-full bg-[#F5B82E] text-[15px] font-black text-[#2D1469]"
            >
              سجّل طفلك
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;