import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

const C = {
  purple: "#2D1469",
  gold: "#F5B82E",
  goldText: "#E3A008",
  text: "#3B3552",
  muted: "#77718B",
  border: "#EFEAF8",
};

const REVIEWS = [
  {
    name: "أ/ سارة",
    role: "والدة طالب (10 سنوات)",
    letter: "س",
    text: "أكثر حاجة أعجبتني الربط بين البرمجة وقصص الأنبياء، ابني بقى متحمس للبرمجة وفي نفس الوقت بيتعلّم قيم عظيمة.",
  },
  {
    name: "أ/ أحمد",
    role: "والد طالب (12 سنة)",
    letter: "أ",
    text: "ابني تطور جدًا في التركيز والتفكير المنطقي، وبقى عنده ثقة أكبر في نفسه وبيحب يعرض مشاريعه.",
  },
  {
    name: "أ/ مريم",
    role: "والدة طالب (9 سنوات)",
    letter: "م",
    text: "التقارير الشهرية بتفيدني جدًا، بتوضّح نقاط قوة ابني والتحديات اللي محتاج نشتغل عليها وخطة الشهر الجاي.",
  },
  {
    name: "أ/ خالد",
    role: "والد طالب (11 سنة)",
    letter: "خ",
    text: "المدربون محترفين جدًا، وبيعرفوا يتعاملوا مع شخصية كل طفل بطريقة تربوية مميزة ومناسبة لعمره.",
  },
  {
    name: "أ/ هبة",
    role: "والدة طالبة (11 سنة)",
    letter: "ه",
    text: "ابنتي اتعلمت البرمجة وبنت مشاريع مبدعة، وكمان بقت أكثر صبرًا ومسؤولية بعد الأنشطة المرتبطة بالقصص.",
  },
];

const Stars = () => (
  <div className="flex gap-1" aria-label="5 من 5 نجوم">
    {[0, 1, 2, 3, 4].map((i) => (
      <svg key={i} viewBox="0 0 24 24" className="h-4 w-4" fill={C.gold} aria-hidden="true">
        <path d="m12 2.5 2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9Z" />
      </svg>
    ))}
  </div>
);

const ReviewCard = ({ review, index }) => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    transition={{ duration: 0.5, delay: (index % 3) * 0.07, ease: EASE }}
    whileHover={{
      y: -4,
      boxShadow: "0 18px 38px -20px rgba(45,20,105,0.28)",
    }}
    className="flex h-full flex-col rounded-[22px] border bg-white p-7 shadow-[0_10px_30px_-22px_rgba(45,20,105,0.25)] transition-shadow"
    style={{ borderColor: C.border }}
  >
    <Stars />

    <p
      className="mt-5 flex-1 text-[14px] font-medium leading-[2.1]"
      style={{ color: C.text }}
    >
      {review.text}
    </p>

    <div
      className="mt-5 flex items-center gap-3 border-t pt-5"
      style={{ borderColor: C.border }}
    >
      <span
        className="flex h-[54px] w-[54px] shrink-0 items-center justify-center rounded-full text-xl font-black text-white"
        style={{ backgroundColor: C.purple }}
      >
        {review.letter}
      </span>

      <div>
        <h4 className="text-sm font-extrabold" style={{ color: C.purple }}>
          {review.name}
        </h4>
        <p className="mt-0.5 text-xs font-medium" style={{ color: C.muted }}>
          {review.role}
        </p>
      </div>
    </div>
  </motion.article>
);

const CtaCard = () => (
  <motion.article
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    transition={{ duration: 0.5, delay: 0.14, ease: EASE }}
    whileHover={{
      y: -4,
      boxShadow: "0 20px 40px -20px rgba(45,20,105,0.5)",
    }}
    className="flex h-full flex-col items-center justify-center rounded-[22px] px-7 py-8 text-center transition-shadow"
    style={{ backgroundColor: C.purple }}
  >
    <span className="text-4xl leading-none" aria-hidden="true">
      ⭐
    </span>

    <p className="mt-5 text-[15px] font-bold leading-[2] text-white">
      انضم لعائلة عهد أكاديمي وخلّي تجربة طفلك هي الجاية.
    </p>

    <Link
      to="/register"
      className="mt-6 inline-flex h-12 items-center justify-center rounded-full px-8 text-base font-black transition duration-300 hover:brightness-105"
      style={{ backgroundColor: C.gold, color: C.purple }}
    >
      احجز دلوقتي
    </Link>
  </motion.article>
);

const Testimonials = () => {
  return (
    <section
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="w-full overflow-hidden bg-white py-12 sm:py-16 lg:py-20"
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700;800;900&display=swap');
      `}</style>

      <div className="mx-auto max-w-[1100px] px-5 sm:px-7">
        {/* Title */}
        <div className="mb-10 text-center sm:mb-14">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ color: C.goldText }}
            className="text-xs font-extrabold sm:text-sm"
          >
            تجارب حقيقية.. تغيير حقيقي
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: EASE }}
            style={{ color: C.purple }}
            className="mt-2 text-2xl font-black sm:text-3xl lg:text-4xl"
          >
            أولياء الأمور يقولون عنا
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {REVIEWS.map((review, index) => (
            <ReviewCard key={review.name} review={review} index={index} />
          ))}

          <CtaCard />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;