import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { createPortal } from "react-dom";
import {
  BookOpen,
  Brain,
  AlertCircle,
  CheckCircle2,
  Lightbulb,
  Waves,
  Wheat,
  Anchor,
  Gavel,
  HeartHandshake,
  Sparkles,
  X,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];

/* ============================================================
    قصص الأنبياء: المشكلة ← التفكير المنطقي ← الحل ← مهارة برمجية
   ============================================================ */
const STORIES = [
  {
    id: "ibrahim",
    prophet: "نبي الله إبراهيم",
    title: "حين تحتاج برهانًا",
    problem:
      "عاش إبراهيم بين قوم يعبدون الأصنام، وحين سألهم: «أتعبدون ما تنحتون؟» رفضوا التفكير واستمروا في تقليد الآباء بدون دليل.",
    thinking:
      "بدل الجدال الكلامي، استخدم إبراهيم أسلوب البرهان العملي: قدّم دليلًا ملموسًا يُثبت خطأ الفكرة — كسر كل الأصنام الصغيرة وترك الكبير، ليجبرهم على التفكير: لو كانت الأصنام آلهة حقًا لما عجزت عن الدفاع عن نفسها.",
    solution:
      "أدرك القوم أن أصنامهم لا تسمع ولا تنفع ولا تضر، وظهر الحق في قلوب من كان يفكر بصدق.",
    skill: "التفكير النقدي والبرهان",
    skillEn: "Critical Thinking",
    icon: Lightbulb,
    color: "#E8A317",
    banner: "from-amber-200 to-amber-50",
  },

  {
    id: "musa",
    prophet: "نبي الله موسى",
    title: "الهدوء عند البحر",
    problem:
      "وصل موسى بقومه إلى البحر والجيش المصري خلفهم يلاحقهم — طريق مسدود أمامهم وخطر حقيقي خلفهم، وفزع بعضهم وقالوا: «إنا لمدركون».",
    thinking:
      "بدل الذعر والقرارات المتسرعة، هدأ موسى وبقى عقله واضحًا: «كلا إن معي ربي سيهدين» — ثم نفّذ التعليمات بدقة: اضرب البحر بعصاك.",
    solution:
      "انشق البحر ونجا موسى ومن معه، لأن الهدوء والثقة مع اتباع الخطوات الصحيحة هما الطريق الوحيد لحل المشكلات المستحيلة.",
    skill: "حل المشكلات تحت الضغط",
    skillEn: "Problem Solving",
    icon: Waves,
    color: "#3B7DBF",
    banner: "from-sky-200 to-sky-50",
  },
  {
    id: "sulaiman",
    prophet: "نبي الله سليمان",
    title: "الحكمة في القضاء",
    problem:
      "اختلف راعيان على ناقة واحدة: كل واحد يقول إنها له، ولم يكن هناك شاهد ولا دليل يحسم النزاع.",
    thinking:
      "فكر سليمان بطريقة منطقية غير مباشرة: بدل السؤال المباشر «من صاحب الناقة؟»، اقترح حلًا اختباريًا يكشف الحقيقة: «نذبح الناقة ونتقاسمها» — فالصاحب الحقيقي وحده هو الذي سيرفض ذبح ناقته.",
    solution:
      "اعترف الراعي الحقيقي فورًا، وظهر الحق بدون شهود وبدون جدال — لأن السؤال الصحيح يكشف الإجابة الصحيحة.",
    skill: "التحليل المنطقي",
    skillEn: "Logical Analysis",
    icon: Gavel,
    color: "#8B79E8",
    banner: "from-violet-200 to-violet-50",
  },
  {
    id: "nuh",
    prophet: "نبي الله نوح",
    title: "الاستمرارية رغم الفشل المتكرر",
    problem:
      "دعا نوح قومه 950 عامًا إلى الله، وكل مرة كان يواجه السخرية والرفض والتصميم على الباطل، ورغم ذلك لم يستسلم.",
    thinking:
      "كان نوح يفكر في المهمة لا في النتيجة الفورية: «أدعوهم ليلًا ونهارًا سرًّا وجهرًا» — كرّر المحاولة بطرق مختلفة، وعدّل أسلوبه، ولم يتوقف مهما تكرر الرفض.",
    solution:
      "صنع نوح السفينة بتعليمات دقيقة رغم سخرية قومه، ونجا من معه من الإيمان — لأن الاستمرارية هي التي تصنع النجاح النهائي.",
    skill: "المثابرة والتكرار Loops",
    skillEn: "Persistence & Iteration",
    icon: Anchor,
    color: "#D9603B",
    banner: "from-orange-200 to-orange-50",
  },
 
];

const fade = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/* ---------- خطوة داخل البورتال ---------- */
const Step = ({ icon: Icon, label, text, color, bg }) => (
  <div className="flex gap-3">
    <span
      className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-xl"
      style={{ background: bg, color }}
    >
      <Icon size={17} strokeWidth={2.1} />
    </span>
    <div>
      <h4 className="text-sm font-extrabold" style={{ color }}>
        {label}
      </h4>
      <p className="mt-1 text-[13.5px] font-medium leading-7 text-[#55506F]">
        {text}
      </p>
    </div>
  </div>
);

/* ---------- نافذة البورتال المنبثقة للقصة ---------- */
const StoryModal = ({ story, index, total, onClose, onNext, onPrev }) => {
  const scrollRef = useRef(null);

  // منع تمرير الصفحة الخلفية عند فتح المودال
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  // الكيبورد: Esc للإغلاق — وفي الاتجاه RTL السهم الشمال = التالي واليمين = السابق
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onNext();
      if (e.key === "ArrowRight") onPrev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNext, onPrev]);

  // رجّع المحتوى لأوله عند التنقل بين القصص
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0 });
  }, [story.id]);

  const Icon = story.icon;

  const modalContent = (
    <div
      dir="rtl"
      role="dialog"
      aria-modal="true"
      aria-label={story.prophet}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
    >
      {/* خلفية معتمة */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
      />

      {/* محتوى المودال */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3, ease: EASE }}
        className="relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[32px] bg-white shadow-2xl"
      >
        {/* رأس المودال + زر الإغلاق */}
        <div
          className={`relative flex shrink-0 items-center justify-between bg-gradient-to-l px-6 py-5 ${story.banner}`}
        >
          <div className="flex items-center gap-4">
            <span
              className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white shadow-sm"
              style={{ color: story.color }}
            >
              <Icon size={24} strokeWidth={1.8} />
            </span>
            <div>
              <h3 className="text-lg font-extrabold text-[#3B3663]">
                {story.prophet}
              </h3>
              <p className="text-sm font-bold text-[#6E6890]">{story.title}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white/80 text-[#6E6890] transition-colors hover:bg-white hover:text-black"
          >
            <X size={18} strokeWidth={2.4} />
          </button>
        </div>

        {/* تفاصيل القصة (بتسكرول جواها بس) */}
        <div ref={scrollRef} className="flex-1 overflow-y-auto">
          <motion.div
            key={story.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="space-y-6 p-6"
          >
            <span
              className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
              style={{ background: `${story.color}18`, color: story.color }}
            >
              <Sparkles size={12} />
              {story.skill} · {story.skillEn}
            </span>

            <div className="space-y-4">
              <Step
                icon={AlertCircle}
                label="المشكلة"
                text={story.problem}
                color="#C2549B"
                bg="#FBE9F4"
              />
              <Step
                icon={Brain}
                label="التفكير المنطقي"
                text={story.thinking}
                color={story.color}
                bg={`${story.color}14`}
              />
              <Step
                icon={CheckCircle2}
                label="الحل والنتيجة"
                text={story.solution}
                color="#2FA893"
                bg="#E4F5F0"
              />
            </div>
          </motion.div>
        </div>

        {/* شريط التنقل:
            الديسكتوب → السهمين مع بعض على اليمين، والعداد على الشمال
            الموبايل  → سهم على اليمين (السابق) وسهم على الشمال (التالي) والعداد في النص */}
        <div className="flex shrink-0 items-center justify-between border-t border-violet-100 px-6 py-4 md:justify-start md:gap-2.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="القصة السابقة"
            className="grid h-10 w-10 place-items-center rounded-xl border border-violet-200 bg-violet-50 text-[#6D5BD0] transition-colors hover:bg-violet-100"
          >
            <ChevronRight size={20} strokeWidth={2.4} />
          </button>

          <span className="text-sm font-bold text-[#6E6890] md:order-last md:ms-auto">
            {index + 1} / {total}
          </span>

          <button
            type="button"
            onClick={onNext}
            aria-label="القصة التالية"
            className="grid h-10 w-10 place-items-center rounded-xl bg-[#6D5BD0] text-white transition-colors hover:bg-[#5b4ab9]"
          >
            <ChevronLeft size={20} strokeWidth={2.4} />
          </button>
        </div>
      </motion.div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

/* ---------- القسم الرئيسي ---------- */
const Stories = () => {
  const [activeId, setActiveId] = useState(null);

  const activeIndex = STORIES.findIndex((s) => s.id === activeId);
  const activeStory = activeIndex >= 0 ? STORIES[activeIndex] : null;

  const close = () => setActiveId(null);

  const next = () => {
    if (activeIndex < 0) return;
    setActiveId(STORIES[(activeIndex + 1) % STORIES.length].id);
  };

  const prev = () => {
    if (activeIndex < 0) return;
    setActiveId(STORIES[(activeIndex - 1 + STORIES.length) % STORIES.length].id);
  };

  return (
    <section
      id="stories"
      dir="rtl"
      className="relative isolate overflow-hidden bg-gradient-to-b from-[#FAF8FF] via-[#F5F1FD] to-[#EFEAFB] px-4 py-16 md:py-24"
    >
      {/* خلفية زخرفية */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <span className="absolute -top-24 -start-24 h-80 w-80 rounded-full bg-gradient-to-br from-violet-300/40 to-transparent blur-2xl" />
        <span className="absolute top-1/3 -end-28 h-96 w-96 rounded-full bg-gradient-to-bl from-purple-300/35 to-transparent blur-2xl" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* العنوان */}
        <motion.div
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.4 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-[#6D5BD0] px-5 py-2 text-sm font-bold text-white md:text-base">
            <BookOpen size={16} />
            قصص ملهمة
          </span>
          <h2 className="mt-5 text-4xl font-extrabold leading-[1.5] text-[#3B3663] md:text-5xl">
            قصص الأنبياء{" "}
            <span className="relative inline-block">
              <span className="relative z-10">والتفكير المنطقي</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 z-0 h-3 rounded-full bg-violet-300/60 md:bottom-2 md:h-4"
              />
            </span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base font-medium leading-loose text-[#6E6890] md:text-lg">
            كل نبي واجه مشكلة كبيرة، وحلّها بتفكير هادئ ومنطقي — نفس مهارات
            البرمجة التي يتعلمها طفلك خطوة بخطوة. (اسحب يميناً ويساراً لاستكشاف القصص)
          </p>
        </motion.div>

        {/* الهوريزونتال سكرول */}
        <div className="relative mt-12 md:mt-16">
          <div
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto px-2 pb-6 pt-2 [scrollbar-color:#c4b5fd_transparent] [scrollbar-width:thin] md:gap-6"
          >
            {STORIES.map((story) => {
              const Icon = story.icon;
              return (
                <motion.article
                  key={story.id}
                  variants={fade}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                  className="flex w-[280px] shrink-0 snap-start flex-col overflow-hidden rounded-[24px] border border-violet-100 bg-white/90 shadow-[0_10px_30px_-16px_rgba(109,91,208,0.25)] backdrop-blur-sm sm:w-[340px]"
                >
                  {/* رأس الكارت */}
                  <div
                    className={`relative flex items-center gap-4 bg-gradient-to-l px-5 py-5 ${story.banner}`}
                  >
                    <span
                      className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white shadow-sm"
                      style={{ color: story.color }}
                    >
                      <Icon size={28} strokeWidth={1.8} />
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-lg font-extrabold leading-snug text-[#3B3663]">
                        {story.prophet}
                      </h3>
                      <p className="mt-0.5 text-sm font-bold text-[#6E6890]">
                        {story.title}
                      </p>
                    </div>
                  </div>

                  {/* محتوى الكارت */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                        style={{
                          background: `${story.color}18`,
                          color: story.color,
                        }}
                      >
                        <Sparkles size={12} />
                        {story.skill}
                      </span>
                      <p className="mt-3 line-clamp-3 text-sm font-medium leading-7 text-[#6E6890]">
                        {story.problem}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveId(story.id)}
                      className="mt-6 flex w-full items-center justify-between rounded-full border border-violet-200 bg-violet-50 px-4 py-2.5 text-sm font-bold text-[#6D5BD0] transition-colors hover:bg-violet-100"
                    >
                      <span>اقرأ القصة كاملة</span>
                      <ChevronLeft size={17} strokeWidth={2.4} />
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* ملاحظة أسفل */}
        <motion.p
          variants={fade}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="mx-auto mt-12 max-w-2xl rounded-2xl border border-violet-200 bg-white/70 px-6 py-4 text-center text-sm font-semibold leading-loose text-[#6E6890] backdrop-blur-sm md:text-base"
        >
          في أكاديميتنا لا نعلّم الأكواد فقط — نعلّم طفلك كيف يفكر: يحدد
          المشكلة، يحللها بهدوء، ثم يبني الحل خطوة بخطوة، تمامًا مثل الأنبياء
          عليهم السلام.
        </motion.p>
      </div>

      {/* بورتال القصة */}
      <AnimatePresence>
        {activeStory && (
          <StoryModal
            key="story-modal"
            story={activeStory}
            index={activeIndex}
            total={STORIES.length}
            onClose={close}
            onNext={next}
            onPrev={prev}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Stories;