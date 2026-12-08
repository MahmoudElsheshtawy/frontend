import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Code2,
  BookOpen,
  Lightbulb,
  Clock,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
} from "lucide-react";
import { assets } from "../assets/frontend_assets/assets";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

/* ====== غيّر الفيديو من هنا ====== */
const VIDEO_SRC = assets.myvTrim; // الفيديو من ملف assets (زي كمبوننت About)
const VIDEO_POSTER = ""; // صورة الغلاف (اختياري)

/* ====== مراحل الربط بين البرمجة والقصص ====== */
const STEPS = [
  {
    icon: Code2,
    title: "الجزء البرمجي",
    badge: "أول 45 دقيقة",
    points: [
      "الطالب بيتعلم أساسيات البرمجة وبيتأسس برمجيًا بشكل قوي جدًا.",
      "بيتعرض لكل المفاهيم البرمجية من خلال أنشطة ومشاريع عملية.",
    ],
  },
  {
    icon: BookOpen,
    title: "الجزء التربوي",
    badge: "آخر 15 دقيقة",
    points: ["في آخر الحصة بنحكي قصة من قصص الأنبياء أو الصحابة."],
  },
  {
    icon: Lightbulb,
    title: "تحويل القصة إلى مشروع إبداعي",
    badge: "الحصة اللي بعدها",
    points: [
      "بنبدأ نعمل مشروع مستوحى من القصة.",
      "الطفل بيتخيل مشهد أو مشاهد من القصة بدون تمثيل للأنبياء.",
      "بيستلهم المشهد ويحوّله لمشروع برمجي إبداعي.",
    ],
  },
];

const EXAMPLES = [
  {
    title: "قصة سيدنا أيوب عليه السلام",
    text: "نتعلم قيمة الصبر من خلال القصة، ثم نستوحي منها مشروعًا برمجيًا.",
  },
  {
    title: "قصة الصحابي أبو هريرة رضي الله عنه",
    text: "بنعيش مع القصة، وفي الحصة اللي بعدها بنرسم هرة أو قطة، ومن خلالها بنتعلم الرسم الرقمي ونربطه بالقصة.",
  },
];

/* حركات الدخول */
const listVariants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

const riseVariants = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/* ==============================
   VIDEO CARD
================================ */

const formatTime = (s) => {
  if (!Number.isFinite(s) || s < 0) return "0:00";
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, "0")}`;
};

/* زر تحكم صغير وراقي */
const CtrlBtn = ({ label, onClick, children }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label={label}
    className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-white/90 transition-colors duration-200 hover:bg-white/15 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
  >
    {children}
  </button>
);

const VideoCard = () => {
  const reduceMotion = useReducedMotion();
  const wrapRef = useRef(null);
  const videoRef = useRef(null);
  const trackRef = useRef(null);

  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(0);

  useEffect(() => {
    const onFs = () => setFullscreen(document.fullscreenElement === wrapRef.current);
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const togglePlay = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused) {
      v.play().catch(() => {});
      setStarted(true);
    } else {
      v.pause();
    }
  };

  const toggleMute = () => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    setMuted(v.muted);
  };

  const toggleFullscreen = () => {
    const wrap = wrapRef.current;
    const v = videoRef.current;
    if (document.fullscreenElement) {
      document.exitFullscreen?.();
    } else if (wrap?.requestFullscreen) {
      wrap.requestFullscreen().catch(() => {});
    } else if (v?.webkitEnterFullscreen) {
      v.webkitEnterFullscreen(); /* iPhone */
    }
  };

  const seekFromEvent = (e) => {
    const v = videoRef.current;
    const track = trackRef.current;
    if (!v || !track || !duration) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    v.currentTime = ratio * duration;
    setCurrent(v.currentTime);
  };

  const onTrackDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromEvent(e);
  };

  const onTrackMove = (e) => {
    if (e.buttons === 1) seekFromEvent(e);
  };

  const onTrackKey = (e) => {
    const v = videoRef.current;
    if (!v) return;
    if (e.key === "ArrowRight") v.currentTime = Math.min(duration, v.currentTime + 5);
    if (e.key === "ArrowLeft") v.currentTime = Math.max(0, v.currentTime - 5);
  };

  const progress = duration ? (current / duration) * 100 : 0;
  /* الأدوات ثابتة تحت الفيديو طول ما الفيديو اتشغّل */
  const controlsVisible = started;

  return (
    <div className="relative mx-auto w-full max-w-[340px] sm:max-w-[380px]">
      <div
        ref={wrapRef}
        className={`relative overflow-hidden ${
          fullscreen
            ? "flex h-full w-full items-center justify-center bg-black"
            : "rounded-[24px] shadow-[0_20px_44px_-20px_rgba(45,20,105,0.45)] sm:rounded-[28px]"
        }`}
      >
        <video
          ref={videoRef}
          src={VIDEO_SRC}
          poster={VIDEO_POSTER || undefined}
          preload="metadata"
          playsInline
          onClick={togglePlay}
          onPlay={() => {
            setPlaying(true);
            setStarted(true);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => {
            setPlaying(false);
            setStarted(false);
            if (videoRef.current) videoRef.current.currentTime = 0;
          }}
          onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          className={
            fullscreen
              ? "block h-full w-full cursor-pointer object-contain"
              : "block aspect-[9/16] h-auto w-full cursor-pointer object-contain"
          }
        />

        {/* زر التشغيل الكبير */}
        <AnimatePresence>
          {!playing && (
            <motion.button
              key="big-play"
              type="button"
              onClick={togglePlay}
              aria-label="تشغيل الفيديو"
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{ duration: 0.35, ease: EASE }}
              className="group absolute inset-0 grid place-items-center focus:outline-none"
            >
              <span className="relative grid h-[84px] w-[84px] place-items-center sm:h-[92px] sm:w-[92px]">
                {/* موجتين ناعمتين بيتمددوا ويخفوا ورا الزر (عند البداية وعند الإيقاف) */}
                {!reduceMotion &&
                  [0, 1].map((i) => (
                    <motion.span
                      key={i}
                      aria-hidden
                      className="absolute inset-0 rounded-full border border-white/60"
                      initial={{ scale: 1, opacity: 0.55 }}
                      animate={{ scale: 1.7, opacity: 0 }}
                      transition={{
                        duration: 2.4,
                        ease: "easeOut",
                        repeat: Infinity,
                        delay: i * 1.2,
                      }}
                    />
                  ))}
                {/* حلقة ثابتة أنعم */}
                <span className="absolute inset-[-7px] rounded-full border border-white/25" />
                {/* الدائرة: لون صريح بدون بلور */}
                <motion.span
                  animate={reduceMotion ? undefined : { scale: [1, 1.05, 1] }}
                  transition={{ duration: 2.4, ease: "easeInOut", repeat: Infinity }}
                  className="relative grid h-full w-full place-items-center rounded-full bg-white/95 text-[#231054] shadow-[0_10px_30px_-8px_rgba(0,0,0,0.4)] transition-colors duration-300 group-hover:bg-white group-focus-visible:ring-2 group-focus-visible:ring-white"
                >
                  {/* مثلث متوسّط بصرياً في الدائرة */}
                  <svg viewBox="0 0 24 24" className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden>
                    <polygon
                      points="16.5,4.5 16.5,19.5 6.5,12"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </motion.span>
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* شريط التحكم: ثابت تحت الفيديو */}
        <div
          dir="ltr"
          className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/25 to-transparent px-3 pb-2.5 pt-10 transition-opacity duration-300 ${
            controlsVisible ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          {/* شريط التقدم */}
          <div
            ref={trackRef}
            role="slider"
            tabIndex={0}
            aria-label="موضع الفيديو"
            aria-valuemin={0}
            aria-valuemax={Math.round(duration) || 0}
            aria-valuenow={Math.round(current)}
            onPointerDown={onTrackDown}
            onPointerMove={onTrackMove}
            onKeyDown={onTrackKey}
            className="group/track relative mx-1 flex h-4 cursor-pointer touch-none items-center focus:outline-none"
          >
            <span className="relative h-[3px] w-full rounded-full bg-white/30 transition-all duration-200 group-hover/track:h-[5px]">
              <span
                className="absolute inset-y-0 left-0 rounded-full bg-[#F5B82E]"
                style={{ width: `${progress}%` }}
              />
              <span
                className="absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 scale-0 rounded-full bg-white shadow-md transition-transform duration-200 group-hover/track:scale-100 group-focus-visible/track:scale-100"
                style={{ left: `${progress}%` }}
              />
            </span>
          </div>

          {/* الأزرار */}
          <div className="mt-0.5 flex items-center gap-0.5">
            <CtrlBtn label={playing ? "إيقاف مؤقت" : "تشغيل"} onClick={togglePlay}>
              {playing ? (
                <Pause size={18} strokeWidth={0} fill="currentColor" />
              ) : (
                <Play size={18} strokeWidth={0} fill="currentColor" />
              )}
            </CtrlBtn>

            <CtrlBtn label={muted ? "تشغيل الصوت" : "كتم الصوت"} onClick={toggleMute}>
              {muted ? <VolumeX size={18} strokeWidth={2} /> : <Volume2 size={18} strokeWidth={2} />}
            </CtrlBtn>

            <span className="ml-1.5 text-[12px] font-semibold tabular-nums tracking-wide text-white/85">
              {formatTime(current)} <span className="text-white/50">/</span> {formatTime(duration)}
            </span>

            <span className="flex-1" />

            <CtrlBtn
              label={fullscreen ? "إغلاق ملء الشاشة" : "ملء الشاشة"}
              onClick={toggleFullscreen}
            >
              {fullscreen ? <Minimize size={18} strokeWidth={2} /> : <Maximize size={18} strokeWidth={2} />}
            </CtrlBtn>
          </div>
        </div>
      </div>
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

      <div className="relative mx-auto grid max-w-[1180px] items-center gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-14">
        {/* ====== اليمين: الشرح ====== */}
        <motion.div
          variants={reduceMotion ? undefined : listVariants}
          initial={reduceMotion ? false : "hidden"}
          whileInView="show"
          viewport={{ once: true, margin: "-60px" }}
        >
          <motion.h2
            variants={riseVariants}
            className="text-[26px] font-black leading-[1.75] text-[#231054] sm:text-3xl lg:text-[34px]"
          >
            إزاي بنربط بين البرمجة{" "}
            <span className="text-[#D99A08]">وقصص الأنبياء والصحابة؟</span>
          </motion.h2>

          {/* المراحل */}
          <ol className="mt-6 space-y-3.5">
            {STEPS.map((step, i) => {
              const Icon = step.icon;

              return (
                <motion.li
                  key={step.title}
                  variants={itemVariants}
                  className="group rounded-2xl border border-[#E6DDF6] bg-white/85 p-4 shadow-[0_10px_26px_-20px_rgba(45,20,105,0.35)] transition-colors duration-300 hover:border-[#F5B82E]/60 hover:bg-white sm:p-5"
                >
                  <div className="flex items-center gap-3.5">
                    <span className="relative grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-[#231054] text-[#F5B82E] transition-colors duration-300 group-hover:bg-[#F5B82E] group-hover:text-[#231054]">
                      <Icon size={22} />
                      <span className="absolute -right-2 -top-2 grid h-5 w-5 place-items-center rounded-full bg-[#F5B82E] text-[10px] font-black text-[#231054] ring-2 ring-white">
                        {i + 1}
                      </span>
                    </span>

                    <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-x-3 gap-y-1">
                      <h3 className="text-base font-black leading-[1.7] text-[#231054] sm:text-[17px]">
                        {step.title}
                      </h3>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F5B82E]/15 px-3 py-1 text-[11px] font-extrabold text-[#8A5F00] sm:text-xs">
                        <Clock size={13} />
                        {step.badge}
                      </span>
                    </div>
                  </div>

                  <ul className="mt-3 space-y-1.5 pr-1">
                    {step.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-[13px] font-semibold leading-[1.95] text-[#6B6880] sm:text-sm"
                      >
                        <span
                          aria-hidden
                          className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#F5B82E]"
                        />
                        {point}
                      </li>
                    ))}
                  </ul>
                </motion.li>
              );
            })}
          </ol>

          {/* أمثلة توضيحية */}
          <motion.div variants={riseVariants} className="mt-6">
            <p className="mb-3 text-sm font-black text-[#231054] sm:text-base">
              أمثلة توضيحية
            </p>

            <div className="grid gap-3 sm:grid-cols-2">
              {EXAMPLES.map((ex) => (
                <div
                  key={ex.title}
                  className="rounded-2xl border border-[#F5B82E]/40 bg-[#F5B82E]/10 p-4"
                >
                  <h4 className="text-[14px] font-black leading-[1.7] text-[#231054] sm:text-[15px]">
                    {ex.title}
                  </h4>
                  <p className="mt-1 text-[13px] font-semibold leading-[1.9] text-[#6B6880] sm:text-sm">
                    {ex.text}
                  </p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-[13px] font-semibold leading-[1.9] text-[#6B6880] sm:text-sm">
              في نهاية كورس الرسم الرقمي، الطالب بيقدر يرسم لوحة كاملة فيها
              أشخاص وخلفيات وتفاصيل مختلفة.
            </p>
          </motion.div>
        </motion.div>

        {/* ====== الشمال: الفيديو ====== */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.6, ease: EASE }}
          className="order-first lg:order-none"
        >
          <VideoCard />
        </motion.div>
      </div>

      {/* الختام */}
      <motion.p
        initial={reduceMotion ? false : { opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, ease: EASE }}
        className="relative mt-12 text-center text-sm font-extrabold text-[#2D1469]/70 sm:mt-16 sm:text-base"
      >
        لأن مستقبل أبنائنا يستحق أن نبذل له الأفضل 💛
      </motion.p>
    </section>
  );
};

export default Values;