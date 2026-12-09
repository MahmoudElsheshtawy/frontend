import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const WHATSAPP_NUMBER = "201121360736";
const MESSAGE = "السلام عليكم 👋\nمهتم أعرف تفاصيل أكتر عن كورسات عهد أكاديمي.";
const SHOW_AFTER = 300;

const WhatsAppIcon = ({ className }) => (
  <svg viewBox="0 0 32 32" className={className} aria-hidden fill="currentColor">
    <path d="M16.003 3C9.374 3 4 8.373 4 15c0 2.385.697 4.61 1.9 6.484L4 29l7.7-1.86A11.94 11.94 0 0 0 16.003 27C22.63 27 28 21.627 28 15S22.63 3 16.003 3Zm0 21.8c-1.87 0-3.62-.5-5.13-1.38l-.37-.22-4.57 1.1 1.14-4.43-.24-.39A9.76 9.76 0 0 1 6.2 15c0-5.42 4.4-9.8 9.8-9.8S25.8 9.58 25.8 15s-4.4 9.8-9.8 9.8Zm5.4-7.34c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.2-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.2 5.08 4.49.71.3 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.08 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35Z" />
  </svg>
);

const FloatingWhatsApp = () => {
  const [visible, setVisible] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    let ticking = false;
    const update = () => {
      setVisible(window.scrollY > SHOW_AFTER);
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

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="floating-whatsapp"
          initial={{ opacity: 0, scale: 0.4, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.4, y: 30 }}
          transition={{ type: "spring", stiffness: 320, damping: 22, mass: 0.8 }}
          className="fixed bottom-5 right-4 z-40 sm:bottom-6 sm:right-6"
        >
          {/* حلقتي النبض بره الزر — بعيد عن transforms الهوفر/الضغط */}
          {!reduceMotion &&
            [0, 1].map((i) => (
              <motion.span
                key={i}
                aria-hidden
                className="pointer-events-none absolute inset-0 -z-10 rounded-full bg-[#25D366]"
                initial={{ scale: 1, opacity: 0.4 }}
                animate={{ scale: [1, 1.65], opacity: [0.4, 0] }}
                transition={{
                  duration: 2.2,
                  repeat: Infinity,
                  repeatDelay: 2.0,
                  delay: i * 2.1,
                  ease: "easeOut",
                }}
              />
            ))}

          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(MESSAGE)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="تواصل معنا على واتساب"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.92 }}
            transition={{ type: "spring", stiffness: 400, damping: 18 }}
            className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_14px_28px_-10px_rgba(37,211,102,0.8)] sm:h-16 sm:w-16"
          >
            <WhatsAppIcon className="relative h-7 w-7 sm:h-8 sm:w-8" />
          </motion.a>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default FloatingWhatsApp;