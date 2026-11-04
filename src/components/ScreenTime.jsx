import React from "react";
import { motion } from "framer-motion";
import { Gamepad2, Sparkles, Rocket, ArrowRight, Lightbulb } from "lucide-react";

/* ---------- بيانات الكروت بألوان متناسقة وهادئة ---------- */
const cards = [
  {
    num: "01",
    Icon: Gamepad2,
    title: "يستهلكون ولا يبتكرون",
    text: "ولادكم بيقضوا ساعات في العاب و مقاطع من غير اي فايده حقيقيه",
    bulbTitle: "مبتكرون لا مستهلكون",
    bulbText: "ندرّب الأطفال على بناء تطبيقات وألعاب ومشاريع حقيقية منذ اليوم الأول.",
    t: {
      bar: "bg-amber-400",
      num: "text-amber-500/20",
      iconBox: "bg-amber-50 text-amber-600",
      panel: "bg-amber-50/60",
      bulbWrap: "text-amber-600",
      bulbTitle: "text-amber-900",
      border: "hover:border-amber-200",
    },
  },
  {
    num: "02",
    Icon: Sparkles,
    title: "التكنولوجيا تبدو كالسحر",
    text: "بدون أساس متين، يشعر الأطفال بالضياع أمام الذكاء الاصطناعي والبرمجة.",
    bulbTitle: "بنبسط التكنولوجيا لولادكم",
    bulbText: "نجعل الذكاء الاصطناعي والبرمجة ممتعين وسهلّي الفهم لكل الأعمار.",
    t: {
      bar: "bg-emerald-500",
      num: "text-emerald-500/20",
      iconBox: "bg-emerald-50 text-emerald-600",
      panel: "bg-emerald-50/60",
      bulbWrap: "text-emerald-600",
      bulbTitle: "text-emerald-900",
      border: "hover:border-emerald-200",
    },
  },
  {
    num: "03",
    Icon: Rocket,
    title: "المستقبل يتغيّر بسرعة",
    text: "وظائف الغد تتطلب كفاءة رقمية — مهارة لا تزال معظم المدارس تفتقر إلى تدريسها.",
    bulbTitle: "مهارات جاهزة للمستقبل",
    bulbText: "منهجنا مبني على المهارات الأكثر أهمية في العقد القادم.",
    t: {
      bar: "bg-violet-500",
      num: "text-violet-500/20",
      iconBox: "bg-violet-50 text-violet-600",
      panel: "bg-violet-50/60",
      bulbWrap: "text-violet-600",
      bulbTitle: "text-violet-900",
      border: "hover:border-violet-200",
    },
  },
];

/* ---------- أنيميشن خفيف جدًا وهادئ ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 15 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const ScreenTime = () => {
  return (
    <section
      dir="rtl"
      className="relative overflow-hidden bg-gradient-to-b from-white via-slate-50/50 to-white px-4 py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        {/* العنوان */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1.5 text-sm font-bold text-slate-700 shadow-sm">
            <span className="h-2 w-2 rounded-full bg-amber-500" />
            لماذا أكاديمية عهد؟
          </span>

          <h2 className="mt-5 text-3xl font-extrabold leading-relaxed text-slate-900 md:text-5xl">
            وقت الشاشة، بس{" "}
            <span className="relative inline-block text-[#2A2566]">
              <span className="relative z-10">بطريقه تفرق فعلا</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-amber-200/70 md:bottom-2 md:h-4"
              />
            </span>
          </h2>

          <p className="mt-4 text-base leading-loose text-slate-600 md:text-lg">
            نحوّل وقت الشاشة من استهلاك سلبي إلى إبداع فعلي — كل جلسة تبني مهارة
            حقيقية.
          </p>
        </motion.div>

        {/* الكروت بتصميم سلس وخفيف */}
        <div className="mt-12 grid gap-8 md:grid-cols-3 md:mt-16">
          {cards.map((c, index) => (
            <motion.article
              key={c.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className={`group relative flex flex-col overflow-hidden rounded-[24px] border border-slate-200/80 bg-white shadow-sm transition-all duration-300 hover:shadow-md ${c.t.border}`}
            >
              {/* شريط لوني علوي رفيع */}
              <span aria-hidden className={`absolute inset-x-0 top-0 h-1 ${c.t.bar}`} />

              {/* رقم زخرفي خفيف */}
              <span
                aria-hidden
                className={`pointer-events-none absolute end-5 top-4 select-none text-5xl font-black leading-none ${c.t.num}`}
              >
                {c.num}
              </span>

              {/* المحتوى العلوي */}
              <div className="p-6 md:p-8">
                <div className={`grid h-12 w-12 place-items-center rounded-xl ${c.t.iconBox}`}>
                  <c.Icon size={22} strokeWidth={2} />
                </div>

                <h3 className="mt-5 text-lg font-bold text-slate-900 md:text-xl">
                  {c.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 md:text-base">
                  {c.text}
                </p>
              </div>

              {/* القسم السفلي (الميزة / الحل) */}
              <div className={`mt-auto p-6 md:p-8 pt-4 ${c.t.panel}`}>
                <div className="flex items-center gap-2.5">
                  <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full bg-white shadow-xs ${c.t.bulbWrap}`}>
                    <Lightbulb size={14} strokeWidth={2} />
                  </span>
                  <h4 className={`text-sm font-bold ${c.t.bulbTitle}`}>
                    {c.bulbTitle}
                  </h4>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-slate-600 md:text-sm">
                  {c.bulbText}
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScreenTime;