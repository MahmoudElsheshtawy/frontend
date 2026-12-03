import React from "react";
import { motion } from "framer-motion";
import { Sprout, Target, Heart, Sparkles, Lightbulb } from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

const ITEMS = [
  {
    icon: Sprout,
    title: "قيم تربوية",
    text: "نغرس في كل تجربة تعليمية قيمة جميلة تساعد طفلك على النمو والتطور.",
  },
  {
    icon: Target,
    title: "تعلّم له معنى",
    text: "نربط المعرفة بالتجارب والمواقف العملية ليصبح التعلم أكثر تأثيرًا.",
  },
  {
    icon: Heart,
    title: "هوية وقيم",
    text: "محتوى تعليمي يحترم قيم الأسرة العربية ويساهم في بناء شخصية متوازنة.",
  },
];

const Values = () => {
  return (
    <section
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="relative w-full overflow-hidden bg-[#F7F3FE] px-3 py-12 sm:px-8 sm:py-16 lg:py-20"
    >
      <div className="relative mx-auto max-w-[1000px]">
        {/* عنوان القسم */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE }}
          className="mx-auto mb-8 max-w-2xl px-2 text-center sm:mb-12"
        >
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5B82E]/40 bg-[#F5B82E]/10 px-5 py-2 text-xs font-extrabold text-[#2D1469] sm:text-sm">
            <Sparkles size={16} className="text-[#D99A08]" />
            فلسفتنا في التعليم
          </div>

          <h2 className="text-[28px] font-black leading-[2] text-[#231054] sm:text-4xl sm:leading-[1.9] lg:text-5xl lg:leading-[1.8]">
            نبني العقل
            <span className="mx-2 text-[#D99A08]">ونغرس القيم</span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm font-medium leading-[2.1] text-[#6B6880] sm:text-base">
            نؤمن أن التعليم الحقيقي لا يقتصر على اكتساب المعرفة، بل يمتد لبناء
            شخصية واعية ومبدعة تحمل العلم والأخلاق معًا.
          </p>
        </motion.div>

        {/* الصندوق الرئيسي */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="relative overflow-hidden rounded-[26px] bg-[#231054] px-5 py-9 shadow-[0_24px_60px_-30px_rgba(45,20,105,0.55)] sm:rounded-[34px] sm:px-10 sm:py-12 lg:px-14 lg:py-14"
        >
          {/* زخرفة ثابتة هادية */}
          <div className="pointer-events-none absolute -left-20 -top-20 h-64 w-64 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -left-10 -top-10 h-44 w-44 rounded-full border border-white/[0.07]" />
          <div className="pointer-events-none absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-[#F5B82E]/10 blur-[90px]" />

          {/* الرسالة (في النص) */}
          <div className="relative mx-auto max-w-2xl text-center">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-[2px] w-8 bg-[#F5B82E]/70" />
              <span className="text-sm font-extrabold text-[#F5B82E]">
                أكثر من مجرد تعليم
              </span>
              <span className="h-[2px] w-8 bg-[#F5B82E]/70" />
            </div>

            <h3 className="text-[22px] font-black leading-[2.1] text-white sm:text-3xl sm:leading-[2] lg:text-[36px] lg:leading-[1.95]">
              نصنع تجربة تعليمية
              <br />
              <span className="text-[#F5B82E]">تصنع فرقًا في المستقبل</span>
            </h3>

            <div className="mx-auto mt-6 max-w-xl space-y-3 text-sm font-medium leading-[2.1] text-white/75 sm:text-base">
              <p className="font-extrabold text-white">
                في عهد أكاديمي، نهتم بالتفاصيل التي تصنع الفارق.
              </p>
              <p>
                لا نركز فقط على ما يتعلمه الطفل، بل نهتم أيضًا بكيفية تفكيره،
                وتعامله مع الآخرين، وثقته بنفسه.
              </p>
              <p>هدفنا أن تكون كل تجربة تعليمية خطوة حقيقية نحو مستقبل أفضل.</p>
            </div>

            <div className="mt-7 inline-flex items-center gap-3 rounded-2xl bg-white/[0.07] px-5 py-3 text-right">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#F5B82E]/15 text-[#F5B82E]">
                <Lightbulb size={21} />
              </span>
              <div>
                <p className="text-sm font-black text-white">
                  العلم أساس، والقيم تصنع الفرق
                </p>
                <p className="mt-0.5 text-xs font-semibold text-white/55">
                  رؤيتنا في بناء جيل المستقبل
                </p>
              </div>
            </div>
          </div>

          {/* الكروت */}
          <div className="relative mt-9 grid gap-4 border-t border-white/10 pt-8 sm:mt-11 sm:grid-cols-3 sm:gap-5 sm:pt-10">
            {ITEMS.map((item, i) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.1, ease: EASE }}
                  className="group flex flex-col items-center rounded-[22px] border border-white/10 bg-white/[0.055] px-5 py-6 text-center transition-colors duration-300 hover:border-[#F5B82E]/40 hover:bg-white/10"
                >
                  <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-[#F5B82E]/15 text-[#F5B82E] transition-colors duration-300 group-hover:bg-[#F5B82E] group-hover:text-[#231054]">
                    <Icon size={24} />
                  </span>

                  <h4 className="mb-2 text-base font-black leading-[1.9] text-white">{item.title}</h4>

                  <p className="text-[13px] font-medium leading-[2.05] text-white/65">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* الختام */}
        <p className="mt-7 text-center text-sm font-extrabold text-[#2D1469]/70 sm:mt-9 sm:text-base">
          لأن مستقبل أبنائنا يستحق أن نبذل له الأفضل 💛
        </p>
      </div>
    </section>
  );
};

export default Values;