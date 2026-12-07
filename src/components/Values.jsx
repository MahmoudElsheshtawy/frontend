import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sprout, Target, Heart, Brain, Sparkles, Play } from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

/* ====== غيّر الفيديو من هنا ====== */
const VIDEO_SRC = assets.myvTrim; // الفيديو من ملف assets (زي كمبوننت About)
const VIDEO_POSTER = ""; // صورة الغلاف (اختياري)

const POINTS = [
  {
    icon: Sprout,
    title: "قيم تربوية",
    text: "نغرس في كل تجربة تعليمية قيمة تساعد طفلك على النمو.",
  },
  {
    icon: Target,
    title: "تعلّم له معنى",
    text: "نربط المعرفة بالتجارب العملية فيكون التعلم أكثر تأثيرًا.",
  },
  {
    icon: Heart,
    title: "هوية وقيم",
    text: "محتوى يحترم قيم الأسرة العربية ويبني شخصية متوازنة.",
  },
  {
    icon: Brain,
    title: "تفكير وثقة",
    text: "نهتم بكيفية تفكير الطفل وتعامله مع الآخرين وثقته بنفسه.",
  },
];

/* حركات الدخول */
const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: 28 },
  show: { opacity: 1, x: 0, transition: { duration: 0.55, ease: EASE } },
};

const riseVariants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

/* ==============================
   VIDEO CARD
================================ */

const VideoCard = () => {
  const videoRef = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [hovered, setHovered] = useState(false);

  const start = () => {
    const v = videoRef.current;
    if (!v) return;
    v.play();
    setPlaying(true);
  };

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
      {/* زخرفة خلف الفيديو */}
      <span
        aria-hidden
        className="pointer-events-none absolute -bottom-3 -left-3 h-full w-full rounded-[28px] border-2 border-[#F5B82E]/60 sm:-bottom-4 sm:-left-4 sm:rounded-[34px]"
      />
      <span
        aria-hidden
        className="pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-[#F5B82E]/20 blur-2xl"
      />

      {/* حاوية الفيديو: من غير خلفية، وأدوات التحكم تظهر عند الـ hover */}
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onTouchStart={() => setHovered(true)}
        className="relative overflow-hidden rounded-[28px] shadow-[0_28px_60px_-28px_rgba(45,20,105,0.7)] sm:rounded-[34px]"
      >
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={VIDEO_POSTER || undefined}
          preload="metadata"
          playsInline
          controls={playing && hovered}
          onEnded={() => {
            setPlaying(false);
            setHovered(false);
          }}
          onPause={(e) => {
            if (e.currentTarget.ended) setPlaying(false);
          }}
          className="block aspect-[9/16] h-auto w-full object-contain"
        />

        {/* زر التشغيل */}
        {!playing && (
          <button
            type="button"
            onClick={start}
            aria-label="تشغيل الفيديو"
            className="group absolute inset-0 grid place-items-center bg-gradient-to-t from-[#231054]/40 via-transparent to-transparent"
          >
            <span className="relative grid h-[72px] w-[72px] place-items-center sm:h-20 sm:w-20">
              <span className="absolute inset-0 animate-ping rounded-full bg-[#F5B82E]/40 [animation-duration:2.2s]" />
              <span className="relative grid h-full w-full place-items-center rounded-full bg-[#F5B82E] text-[#231054] shadow-[0_12px_30px_-8px_rgba(245,184,46,0.8)] transition-transform duration-300 group-hover:scale-110">
                <Play size={28} fill="currentColor" className="mr-[-3px] rotate-180" />
              </span>
            </span>
          </button>
        )}
      </div>

      {/* شارة عائمة */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.5, ease: EASE }}
        className="absolute -bottom-5 right-4 flex items-center gap-2.5 rounded-2xl bg-white px-4 py-2.5 shadow-[0_14px_30px_-14px_rgba(45,20,105,0.45)] sm:right-6"
      >
        <span className="grid h-9 w-9 place-items-center rounded-xl bg-[#F5B82E]/20 text-[#D99A08]">
          <Sparkles size={18} />
        </span>
        <div>
          <p className="text-[13px] font-black leading-tight text-[#231054]">
            العلم أساس
          </p>
          <p className="text-[11px] font-bold leading-tight text-[#6B6880]">
            والقيم تصنع الفرق
          </p>
        </div>
      </motion.div>
    </div>
  );
};

/* ==============================
   MAIN
================================ */

const Values = () => {
  const reduceMotion = useReducedMotion();

  return (
    <section
      dir="rtl"
      style={{ fontFamily: FONT }}
      className="relative w-full overflow-hidden bg-gradient-to-b from-[#F7F3FE] to-[#EFE8FB] px-4 py-14 sm:px-8 sm:py-20 lg:py-24"
    >
      {/* خلفية ناعمة */}
      <span
        aria-hidden
        className="pointer-events-none absolute -right-24 top-10 h-72 w-72 rounded-full bg-[#E4DDF6] opacity-70 blur-3xl"
      />

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-14 lg:grid-cols-2 lg:gap-16">
        {/* ====== اليمين: النقاط ====== */}
        <motion.div
          variants={reduceMotion ? undefined : listVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.div
            variants={riseVariants}
            className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#F5B82E]/40 bg-[#F5B82E]/10 px-5 py-2 text-xs font-extrabold text-[#2D1469] sm:text-sm"
          >
            <Sparkles size={16} className="text-[#D99A08]" />
            فلسفتنا في التعليم
          </motion.div>

          <motion.h2
            variants={riseVariants}
            className="text-[28px] font-black leading-[1.7] text-[#231054] sm:text-4xl lg:text-[42px]"
          >
            نبني العقل
            <span className="mx-2 text-[#D99A08]">ونغرس القيم</span>
          </motion.h2>

          <motion.p
            variants={riseVariants}
            className="mt-3 max-w-lg text-sm font-medium leading-[2.1] text-[#6B6880] sm:text-base"
          >
            في عهد أكاديمي لا نركز فقط على ما يتعلمه الطفل، بل على شخصيته
            وطريقة تفكيره أيضًا.
          </motion.p>

          <ol className="mt-7 space-y-3.5">
            {POINTS.map((point, i) => {
              const Icon = point.icon;

              return (
                <motion.li
                  key={point.title}
                  variants={itemVariants}
                  whileHover={reduceMotion ? undefined : { x: -6 }}
                  className="group flex items-start gap-4 rounded-2xl border border-[#E6DDF6] bg-white/80 p-4 shadow-[0_10px_26px_-20px_rgba(45,20,105,0.35)] backdrop-blur-sm transition-colors duration-300 hover:border-[#F5B82E]/60 hover:bg-white"
                >
                  <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#231054] text-[#F5B82E] transition-colors duration-300 group-hover:bg-[#F5B82E] group-hover:text-[#231054]">
                    <Icon size={22} />
                    <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[#F5B82E] text-[10px] font-black text-[#231054] ring-2 ring-white">
                      {i + 1}
                    </span>
                  </span>

                  <div className="min-w-0">
                    <h3 className="text-base font-black leading-[1.7] text-[#231054]">
                      {point.title}
                    </h3>
                    <p className="text-[13px] font-semibold leading-[1.95] text-[#6B6880] sm:text-sm">
                      {point.text}
                    </p>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </motion.div>

        {/* ====== الشمال: الفيديو ====== */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, x: -40, scale: 0.97 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, ease: EASE }}
          className="order-first pb-5 lg:order-none lg:pb-0"
        >
          <VideoCard />
        </motion.div>
      </div>

      {/* الختام */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: EASE }}
        className="relative mt-12 text-center text-sm font-extrabold text-[#2D1469]/70 sm:mt-16 sm:text-base"
      >
        لأن مستقبل أبنائنا يستحق أن نبذل له الأفضل 💛
      </motion.p>
    </section>
  );
};

export default Values;