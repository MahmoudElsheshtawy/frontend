import React from "react";
import { motion } from "framer-motion";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

const ITEMS = [
  { emoji: "🌱", text: "قيم تربوية في كل حصة" },
  { emoji: "🎯", text: "مهمة عملية مرتبطة بالقصة" },
  { emoji: "💛", text: "محتوى يحترم قيم الأسرة العربية" },
];

const Values = () => {
  return (
    <section
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="w-full bg-white pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="mx-auto max-w-[1000px] px-5 sm:px-7">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="grid items-center gap-8 rounded-[28px] px-6 py-8 sm:px-10 sm:py-10 lg:grid-cols-2 lg:gap-10"
          style={{
            background: "linear-gradient(135deg, #231054 0%, #2D1469 100%)",
          }}
        >
          {/* Text (right in RTL) */}
          <div>
            <span className="text-xs font-extrabold text-[#F5B82E] sm:text-sm">
              القيم جزء من رحلتنا
            </span>

            <h2 className="mt-2 text-2xl font-black leading-[1.5] text-white sm:text-3xl">
              البرمجة... والقيم مع بعض
            </h2>

            <p className="mt-4 text-xs font-medium leading-[2.1] text-white/80 sm:text-sm">
              في مرحلة المبرمج الصغير (سكراتش) والفن الرقمي، بنربط التعلّم بقصص
              الأنبياء والصحابة — آخر ربع ساعة من الحصة نحكي قصة هادفة
              ونطبّقها عمليًا، فيكبر عند طفلك الكود والقيمة سوا. (التفاصيل جوه
              كورس سكراتش)
            </p>
          </div>

          {/* Items (left in RTL) */}
          <div className="flex flex-col gap-3">
            {ITEMS.map((item, i) => (
              <motion.div
                key={item.text}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.1 + i * 0.08, ease: EASE }}
                className="flex items-center gap-3 rounded-2xl bg-white/10 px-5 py-4 sm:py-[18px]"
              >
                <span className="text-2xl leading-none" aria-hidden="true">
                  {item.emoji}
                </span>
                <span className="text-sm font-bold text-white sm:text-[15px]">
                  {item.text}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Values;