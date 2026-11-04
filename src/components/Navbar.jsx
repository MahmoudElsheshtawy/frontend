import { useState, useEffect, useRef } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const links = [
  { name: "الرئيسية", path: "/" },
  { name: "الكورسات", path: "/LearningJourney" },
  { name: "من نحن", path: "/about" },
  { name: "تواصل معنا", path: "/contact" },
];

const scrollTop = () => window.scrollTo({ top: 0, left: 0, behavior: "smooth" });

const Navbar = () => {
  const [showSidebar, setShowSidebar] = useState(false);
  const [hidden, setHidden] = useState(false); // true = النافبار مخفي
  const lastY = useRef(0);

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

  const linkClass = ({ isActive }) =>
    `relative py-1 transition-colors ${
      isActive ? "text-violet-600 font-semibold" : "text-gray-700 hover:text-violet-600"
    }`;

  return (
    <div className="mb-16 md:mb-19 lg:mb-20">
      {/* Navbar */}
      <div
        className={`fixed inset-x-0 top-0 z-50 px-3 pt-3 transition-transform duration-300 ${
          hidden && !showSidebar ? "-translate-y-[130%]" : "translate-y-0"
        }`}
      >
        <nav
          aria-label="التنقل الرئيسي"
          className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border-2 border-violet-400 bg-white/80 px-4 py-2 shadow-lg shadow-violet-900/10 backdrop-blur-md sm:px-6"
        >
          {/* Logo */}
          <Link to="/" onClick={scrollTop} className="flex shrink-0 items-center gap-2">
            <img
              src={assets.looooogoooo}
              alt="أكاديمية عهد"
              className="h-auto w-[6.25rem] object-contain md:w-[7rem] lg:w-[8rem]"
            />
          </Link>

          {/* Desktop Menu */}
          <ul className="hidden items-center gap-7 text-sm font-medium md:flex md:text-base">
            {links.map((item) => (
              <li key={item.path}>
                <NavLink to={item.path} onClick={scrollTop} className={linkClass}>
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2.5">
            {/* Login: soft indigo (hero background color) */}
            <Link
              to="/login"
              className="hidden rounded-full bg-indigo-50 px-5 py-2.5 text-sm font-medium text-indigo-700 transition hover:-translate-y-0.5 hover:bg-violet-100 hover:text-violet-700 sm:inline-block"
            >
              تسجيل الدخول
            </Link>
            {/* Register: coral (hero CTA color) */}
            <Link
              to="/register"
              className="rounded-full bg-[#FF6B5B] px-4 py-2 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-violet-600 hover:shadow-lg hover:shadow-violet-600/30 sm:px-5 sm:py-2.5"
            >
              اشترك الآن
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              aria-label="فتح القائمة"
              onClick={() => setShowSidebar(true)}
              className="p-1 text-gray-800 md:hidden"
            >
              <Menu size={24} />
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Sidebar */}
      {/* خلفية معتمة */}
      <div
        aria-hidden
        onClick={() => setShowSidebar(false)}
        className={`fixed inset-0 z-[55] bg-[#2E2750]/30 backdrop-blur-[2px] transition-opacity duration-300 ${
          showSidebar ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />

      <div
        className={`fixed right-0 top-0 z-[60] h-full overflow-hidden border-l-2 border-violet-300 bg-white shadow-2xl shadow-violet-900/20 transition-all duration-500 ease-in-out ${
          showSidebar ? "w-full translate-x-0 opacity-100 sm:w-80" : "w-0 translate-x-full opacity-0"
        }`}
      >
        <div className="flex h-full flex-col">
          {/* الرأس */}
          <div className="flex items-center justify-between bg-gradient-to-l from-violet-50 to-white px-5 py-4">
            <img
              src={assets.looooogoooo}
              alt="أكاديمية عهد"
              className="h-auto w-[6.25rem] object-contain"
            />
            <button
              type="button"
              aria-label="إغلاق القائمة"
              onClick={() => setShowSidebar(false)}
              className="grid h-9 w-9 place-items-center rounded-full bg-violet-50 text-violet-700 transition-colors hover:bg-violet-100"
            >
              <X size={20} />
            </button>
          </div>

          {/* اللينكات */}
          <nav className="flex flex-col gap-1.5 px-5 py-5">
            {links.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => {
                  setShowSidebar(false);
                  scrollTop();
                }}
                className={({ isActive }) =>
                  `rounded-2xl px-4 py-3 font-medium transition-colors duration-200 ${
                    isActive
                      ? "bg-violet-100 font-semibold text-violet-700"
                      : "text-gray-700 hover:bg-violet-50 hover:text-violet-700"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </div>
  );
};

export default Navbar;