import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Sprout,
  Heart,
  Lightbulb,
  Rocket,
  Layers,
  Sparkles,
  Play,
  Pause,
  Volume2,
  VolumeX,
  Maximize,
  Minimize,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];
const FONT = "'Cairo', sans-serif";

/* ====== غيّر الفيديو من هنا ====== */
const VIDEO_SRC = "/video/intro.mp4"; // الملف في public/video/intro.mp4
const VIDEO_POSTER = ""; // صورة الغلاف (اختياري)، مثال: "/video-poster.webp"

const POINTS = [
  {
    icon: Sprout,
    title: "يتعلم من قيم الأنبياء",
    text: "يتعرف على قيم الأنبياء ويتعلم منها بطريقة تناسب عقله وواقعه.",
  },
  {
    icon: Heart,
    title: "ألفة ومحبة للأنبياء",
    text: "لا يكتفي بسماع القصة، بل يعيش أحداثها ويتفاعل معها ويشارك في إبداعها.",
  },
  {
    icon: Lightbulb,
    title: "خيال وإبداع",
    text: "يحوّل أحداث القصة إلى مشروع برمجي مبتكر من خياله.",
  },
  {
    icon: Rocket,
    title: "شغف بالتعلم",
    text: "ينتظر القصة في نهاية كل سيشن بحماس، مما يعزز ارتباطه بالرحلة التعليمية.",
  },
  {
    icon: Layers,
    title: "تجربة تعلّم متكاملة",
    text: "تجمع بين المعرفة والمهارات البرمجية والقيم التربوية والتفاعل الإبداعي.",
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

const riseVariants = itemVariants;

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

/* وميض بالـ CSS: مش بيتأثر بإعادة رندر الكمبوننت */
const PULSE_CSS = `
  @keyframes playPulse {
    from { transform: scale(1); opacity: 0.8; }
    to { transform: scale(1.9); opacity: 0; }
  }
  .play-pulse { animation: playPulse 2.4s linear infinite; }
  @media (prefers-reduced-motion: reduce) {
    .play-pulse { display: none; }
  }
`;

const VideoCard = () => {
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

  /* لو الميتاداتا اتحمّلت قبل ما React يربط الـ handlers */
  useEffect(() => {
    const v = videoRef.current;
    if (v && Number.isFinite(v.duration) && v.duration > 0) {
      setDuration(v.duration);
    }
  }, []);

  const readDuration = (v) => {
    const d = v.duration;
    setDuration(Number.isFinite(d) && d > 0 ? d : 0);
  };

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

  const seekTo = (time) => {
    const v = videoRef.current;
    if (!v) return;
    const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : duration;
    if (!d) return;
    const t = Math.min(d, Math.max(0, time));
    v.currentTime = t;
    setCurrent(t);
  };

  const seekFromEvent = (e) => {
    const v = videoRef.current;
    const track = trackRef.current;
    if (!v || !track) return;

    /* لو المدة لسه ما اتحمّلتش، حمّل الميتاداتا */
    if (!duration && (!Number.isFinite(v.duration) || v.duration <= 0)) {
      v.load();
      return;
    }

    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const d = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : duration;
    seekTo(ratio * d);
  };

  const onTrackDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    seekFromEvent(e);
  };

  const onTrackMove = (e) => {
    if (e.buttons === 1) seekFromEvent(e);
  };

  const onTrackUp = (e) => {
    if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  const onTrackKey = (e) => {
    const v = videoRef.current;
    if (!v) return;
    const now = v.currentTime;

    if (e.key === "ArrowRight") {
      e.preventDefault();
      seekTo(now + 5);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      seekTo(now - 5);
    } else if (e.key === "Home") {
      e.preventDefault();
      seekTo(0);
    } else if (e.key === "End") {
      e.preventDefault();
      seekTo(duration);
    }
  };

  const progress = duration ? Math.min(100, (current / duration) * 100) : 0;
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
            setCurrent(0);
          }}
          onLoadedMetadata={(e) => readDuration(e.currentTarget)}
          onDurationChange={(e) => readDuration(e.currentTarget)}
          onTimeUpdate={(e) => setCurrent(e.currentTarget.currentTime)}
          onSeeking={(e) => setCurrent(e.currentTarget.currentTime)}
          onSeeked={(e) => setCurrent(e.currentTarget.currentTime)}
          className={
            fullscreen
              ? "block h-full w-full cursor-pointer object-contain"
              : "block aspect-[9/16] h-auto w-full cursor-pointer object-contain"
          }
        />

        <style>{PULSE_CSS}</style>

        {/* زر التشغيل الكبير مع 3 موجات وميض */}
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
              <span className="relative grid h-[80px] w-[80px] place-items-center sm:h-[88px] sm:w-[88px]">
                {[0, 1, 2].map((i) => (
                  <span
                    key={i}
                    aria-hidden
                    className="play-pulse pointer-events-none absolute inset-0 rounded-full border-2 border-[#F5B82E]"
                    style={{ animationDelay: `${i * -0.8}s` }}
                  />
                ))}

                <span className="relative grid h-full w-full place-items-center rounded-full bg-[#F5B82E] text-[#231054] shadow-[0_12px_32px_-8px_rgba(0,0,0,0.5)] transition duration-300 group-hover:scale-110 group-hover:bg-[#FFC84A] group-focus-visible:ring-4 group-focus-visible:ring-white">
                  <svg viewBox="0 0 24 24" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden>
                    <polygon
                      points="8.5,4.5 8.5,19.5 19,12"
                      fill="currentColor"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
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
            aria-valuenow={Math.round(current) || 0}
            onPointerDown={onTrackDown}
            onPointerMove={onTrackMove}
            onPointerUp={onTrackUp}
            onPointerCancel={onTrackUp}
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
            className="mb-5 inline-flex items-center gap-2.5 rounded-full border-2 border-[#F5B82E] bg-[#231054] px-6 py-2.5 text-sm font-black text-[#F5B82E] shadow-[0_12px_28px_-10px_rgba(35,16,84,0.75)] sm:text-base"
          >
            <Sparkles size={18} className="text-[#F5B82E]" />
            فلسفتنا في التعليم
          </motion.div>

          <motion.h2
            variants={riseVariants}
            className="text-[26px] font-black leading-[1.55] text-[#231054] sm:text-4xl sm:leading-[1.55] lg:text-[38px] lg:leading-[1.55]"
          >
            ماذا يستفيد طفلك من الربط بين البرمجة وقصص الأنبياء؟
          </motion.h2>

          <motion.p
            variants={riseVariants}
            className="mt-4 max-w-lg text-sm font-medium leading-[2.1] text-[#6B6880] sm:text-base"
          >
            في عهد أكاديمي الطفل من 5 الي 10 سنوات؛ بنهتم بشخصية الطفل
            وطريقة تفكيره وثقته بنفسه، جنب المهارات اللي بيتعلمها.
          </motion.p>

          <ol className="mt-7 space-y-3.5">
            {POINTS.map((point, i) => {
              const Icon = point.icon;

              return (
                <motion.li
                  key={point.title}
                  variants={itemVariants}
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