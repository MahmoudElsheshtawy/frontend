import React from "react";
import { Link } from "react-router-dom";
import { motion, MotionConfig } from "framer-motion";
import {
  BookOpen,
  Gamepad2,
  FlaskConical,
  Code2,
  Rocket,
  Users,
  Compass,
  Quote,
  Bookmark,
  HeartHandshake,
  ShieldCheck,
  FileText,
  Puzzle,
  AlertTriangle,
  Lightbulb,
  CheckCircle2,
  ArrowLeft,
} from "lucide-react";

const EASE = [0.25, 0.1, 0.25, 1];

const WHATSAPP_NUMBER = "201121360736";
const FACEBOOK_URL = "https://www.facebook.com/3hd_academy";

/* ---------- الخطوط (نفس خطوط باقي الموقع) ----------
   Readex Pro: النصوص  |  Baloo Bhaijaan 2: العناوين
   لو بتحمّل الخطوط في index.html احذف سطر @import من هنا. */
const FONT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Readex+Pro:wght@300;400;500;600;700&family=Baloo+Bhaijaan+2:wght@600;700;800&display=swap');
.ab-font { font-family: 'Readex Pro', 'Segoe UI', Tahoma, sans-serif; }
.ab-display { font-family: 'Baloo Bhaijaan 2', 'Readex Pro', sans-serif; }
`;

/* ---------- المحتوى ---------- */
const doors = [
  { title: "باب الحكايات", icon: BookOpen, box: "bg-violet-100 text-violet-600", hover: "hover:border-violet-300" },
  { title: "باب الألعاب", icon: Gamepad2, box: "bg-indigo-100 text-indigo-600", hover: "hover:border-indigo-300" },
  { title: "باب الاختراعات", icon: FlaskConical, box: "bg-purple-100 text-purple-600", hover: "hover:border-purple-300" },
  { title: "باب البرمجة", icon: Code2, box: "bg-fuchsia-100 text-fuchsia-600", hover: "hover:border-fuchsia-300" },
  { title: "باب المستقبل", icon: Rocket, box: "bg-amber-100 text-amber-600", hover: "hover:border-amber-300" },
];

const proofs = [
  "عشان كده مش غريب إن طفلة عندها ٦ سنين تقدر تشرح مشروع أبدعته بنفسها..",
  "ومش غريب إن الأطفال بيستنوا السيشن من أسبوع لأسبوع بحماس..",
  "ومش غريب إن ولي أمر يقول: «المكان اللي بنحس إنه بيتنا التاني.. مش مجرد أكاديمي.»",
];

const features = [
  { text: "متابعة مستمرة لكل طفل، وكأنه واحد من العيلة.", icon: HeartHandshake, box: "bg-violet-100 text-violet-600" },
  { text: "فريق جودة بيراجع السيشنز ويتأكد من التطور.", icon: ShieldCheck, box: "bg-indigo-100 text-indigo-600" },
  { text: "تقرير شهري مفصل لولي الأمر.", icon: FileText, box: "bg-purple-100 text-purple-600" },
  { text: "وطريقة تعليم بتناسب شخصية ومهارات كل طفل.", icon: Puzzle, box: "bg-fuchsia-100 text-fuchsia-600" },
];

/* ---------- حركات دخول خفيفة جدًا ---------- */
const fadeUp = {
  hidden: { opacity: 0, y: 8 },
  show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
};

const Reveal = ({ as = "div", children, className = "" }) => {
  const Tag = motion[as];
  return (
    <Tag
      variants={fadeUp}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.25 }}
      className={className}
    >
      {children}
    </Tag>
  );
};

const Group = ({ children, className = "", amount = 0.15 }) => (
  <motion.div
    variants={stagger}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount }}
    className={className}
  >
    {children}
  </motion.div>
);

/* ---------- عناصر مشتركة ---------- */
const Mark = ({ children, tone = "violet" }) => (
  <mark
    className="rounded-sm px-1 text-inherit"
    style={{
      background: `linear-gradient(transparent 58%, ${
        tone === "gold" ? "rgba(255,194,75,0.45)" : "#DDD6FE"
      } 58%)`,
      WebkitBoxDecorationBreak: "clone",
      boxDecorationBreak: "clone",
    }}
  >
    {children}
  </mark>
);

const ChapterTag = ({ children, dark = false }) => (
  <span
    className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-[13px] font-medium ${
      dark
        ? "border-white/15 bg-white/10 text-[#FFD98A]"
        : "border-violet-200 bg-white text-[#7863D0]"
    }`}
  >
    <Bookmark size={13} strokeWidth={2.2} />
    {children}
  </span>
);

const Title = ({ children, dark = false, className = "" }) => (
  <h2
    className={`ab-display mt-4 text-3xl font-extrabold leading-[1.45] md:text-5xl md:leading-[1.4] ${
      dark ? "text-white" : "text-[#3B3663]"
    } ${className}`}
  >
    {children}
  </h2>
);

const Spark = ({ className = "" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
    <path d="M12 0 14.6 9.4 24 12 14.6 14.6 12 24 9.4 14.6 0 12 9.4 9.4Z" />
  </svg>
);

const bodyText =
  "text-base font-normal leading-[2.05] text-[#5F5983] md:text-lg md:leading-[2.1]";

/* ---------- رسمة الكتاب (بطل الحكاية: كتاب الإبداع) ---------- */
const BookArt = () => (
  <svg viewBox="0 0 320 250" className="mx-auto w-full max-w-[340px]" aria-hidden>
    {/* الطريق المنقّط الطالع من الكتاب للنجمة */}
    <path
      d="M160 150 C 118 112 214 92 172 46"
      fill="none"
      stroke="#FFC24B"
      strokeWidth="3"
      strokeLinecap="round"
      strokeDasharray="0.5 9"
    />
    {/* الغلاف */}
    <path d="M14 110 V226 C64 208 118 206 160 230 C202 206 256 208 306 226 V110 Z" fill="#6D5BD0" />
    {/* الصفحات */}
    <path d="M160 96 C118 74 66 76 24 94 V214 C68 198 120 198 160 222 Z" fill="#FFFFFF" />
    <path d="M160 96 C202 74 254 76 296 94 V214 C252 198 200 198 160 222 Z" fill="#EFE9FD" />
    <path d="M160 96 V222" stroke="#D9CFFA" strokeWidth="2" />
    {/* سطور الحكاية */}
    <path
      d="M48 122C80 112 110 112 138 124M48 144C80 134 110 134 138 146M48 166C80 156 110 156 138 168"
      fill="none"
      stroke="#C4B5FD"
      strokeWidth="4"
      strokeLinecap="round"
    />
    <path
      d="M182 124C210 112 240 112 272 122M182 146C210 136 240 136 272 144M182 168C210 158 240 158 272 166"
      fill="none"
      stroke="#D9CFFA"
      strokeWidth="4"
      strokeLinecap="round"
    />
    {/* النجوم */}
    <path d="M12 0 14.6 9.4 24 12 14.6 14.6 12 24 9.4 14.6 0 12 9.4 9.4Z" transform="translate(160 14) scale(1.5)" fill="#FFC24B" />
    <path d="M12 0 14.6 9.4 24 12 14.6 14.6 12 24 9.4 14.6 0 12 9.4 9.4Z" transform="translate(238 52) scale(0.8)" fill="#FFE0BC" />
    <path d="M12 0 14.6 9.4 24 12 14.6 14.6 12 24 9.4 14.6 0 12 9.4 9.4Z" transform="translate(78 40) scale(0.7)" fill="#FFE0BC" />
  </svg>
);

/* ---------- أيقونات التواصل ---------- */
const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.4 15.1L2 22l5.04-1.6A9.9 9.9 0 1 0 12.04 2Zm0 18.1c-1.5 0-2.9-.4-4.1-1.1l-.3-.2-3 .9.9-2.9-.2-.3a8.1 8.1 0 1 1 6.7 3.6Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1-1.4-.7-2.4-1.3-3.3-2.9-.2-.3.2-.3.7-1.1.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.1-.7.3-.7.8-1 1.6-1 2.5s.6 2.2 1.3 3c1.6 2 3.2 3 5.5 3.7.7.2 1.3.2 1.8.1.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.6-.3Z" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 shrink-0" aria-hidden="true">
    <path d="M13.5 22v-8.2h2.8l.5-3.3h-3.3V8.4c0-.9.3-1.6 1.7-1.6h1.7V3.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3v2.4H7.3v3.3h2.9V22h3.3Z" />
  </svg>
);

/* ============================================================
   الصفحة
   ============================================================ */
export default function AboutUs() {
  return (
    <MotionConfig reducedMotion="user">
      <main dir="rtl" lang="ar" className="ab-font overflow-x-hidden bg-[#FDFCFA] text-[#3B3663]">
        <style>{FONT_CSS}</style>

        {/* ============ الغلاف: بداية الحكاية ============ */}
        <header className="relative isolate overflow-hidden rounded-b-[28px] bg-[#2A2566] text-white md:rounded-b-[36px]">
          <Spark className="absolute right-[8%] top-12 h-4 w-4 text-[#FFC24B]/70" />
          <Spark className="absolute left-[10%] top-24 h-3 w-3 text-white/40" />
          <Spark className="absolute bottom-16 right-[40%] h-3 w-3 text-[#FFE0BC]/50" />

          <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-14 md:px-10 lg:grid-cols-[1.2fr_1fr] lg:gap-14 lg:py-24">
            <Group className="order-2 flex flex-col items-center gap-5 text-center lg:order-1 lg:items-start lg:text-start">
              <motion.span variants={fadeUp}>
                <ChapterTag dark>من نحن · بداية الحكاية</ChapterTag>
              </motion.span>

              <motion.h1
                variants={fadeUp}
                className="ab-display text-4xl font-extrabold leading-[1.35] md:text-6xl"
              >
                كل طفل حكاية..
                <span className="block text-[#FFC24B]">وكل حكاية بداية إبداع</span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="max-w-xl text-base font-light leading-loose text-[#DAD6F2] md:text-lg"
              >
                عهد أكاديمي.. حيث يُبنى الطفل قبل أن يُبنى الكود. رحلة تعليمية
                تجمع بين البرمجة والحكايات، وتساعد طفلك يحوّل أفكاره لمشروعات
                حقيقية.
              </motion.p>

              <motion.div
                variants={fadeUp}
                className="mt-1 flex w-full flex-col gap-3 sm:w-auto sm:flex-row"
              >
                <Link
                  to="/register"
                  onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E24A1E] px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:bg-violet-600"
                >
                  ابدأ رحلة طفلك
                  <ArrowLeft size={16} strokeWidth={2.4} />
                </Link>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById("chapter-1")
                      ?.scrollIntoView({ behavior: "smooth", block: "start" })
                  }
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 hover:border-violet-600 hover:bg-violet-600"
                >
                  اكتشف الحكاية
                </button>
              </motion.div>
            </Group>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.15, ease: EASE }}
              className="order-1 lg:order-2"
            >
              <div className="max-w-[240px] sm:max-w-[340px] mx-auto">
                <BookArt />
              </div>
            </motion.div>
          </div>
        </header>

        {/* ============ الفصل الأول: مكان اختار طريقًا آخر ============ */}
        <section id="chapter-1" className="px-5 py-16 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center lg:gap-14">
            <Group className="flex flex-col gap-5">
              <motion.div variants={fadeUp}>
                <ChapterTag>الفصل الأول</ChapterTag>
                <Title>فيه مكان اختار طريقًا تانيًا</Title>
              </motion.div>

              <motion.p variants={fadeUp} className={bodyText}>
                في زحمة الدنيا، وفي وسط كل الأصوات اللي بتقول للطفل «اسكت»
                و«احفظ» و«متغلطش».. فيه مكان اختار طريق تاني خالص.
              </motion.p>

              <motion.p variants={fadeUp} className={bodyText}>
                مكان قرر إن الطفل مش وعاء بيتحط فيه معلومة.. الطفل ده{" "}
                <Mark>قائد تجربة، صاحب فكرة، ومبتكر صغير</Mark> بيستحق إننا
                نسيب له المساحة..
              </motion.p>

              <motion.p
                variants={fadeUp}
                className="ab-display text-2xl font-bold leading-[1.6] text-[#6D5BD0] md:text-3xl"
              >
                عهد أكاديمي.. مش مجرد أكاديمية لتعليم البرمجة.
              </motion.p>
            </Group>

            {/* الإيمان */}
            <Reveal
              as="figure"
              className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#6D5BD0] to-[#4A3FA8] p-8 text-white md:p-10"
            >
              <Quote size={30} className="text-[#FFC24B]" strokeWidth={2} />
              <p className="mt-4 text-[15px] font-light leading-loose text-violet-100">
                دي حكاية بُنيت على إيمان بسيط وعميق:
              </p>
              <blockquote className="ab-display mt-2 text-3xl font-extrabold leading-[1.45] md:text-4xl">
                بالبرمجة نبني،
                <span className="block text-[#FFD98A]">وبالقصص نلهم.</span>
              </blockquote>
            </Reveal>
          </div>
        </section>

        {/* ============ الفصل الثاني: كتاب الإبداع ============ */}
        <section className="bg-gradient-to-b from-[#F5F1FD] to-[#EBE3FB] px-5 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Group className="mx-auto max-w-2xl text-center">
              <motion.div variants={fadeUp}>
                <ChapterTag>الفصل الثاني</ChapterTag>
                <Title>كتاب الإبداع.. وخمسة أبواب للخيال</Title>
              </motion.div>
              <motion.p variants={fadeUp} className={`mt-4 ${bodyText}`}>
                في يوم، الطفل بيكتشف كتابًا سحريًا بيفتح له أبوابًا مختلفة..
                وعهد أكاديمي هي المكان اللي بيساعده يكتشفها، ويتعلم إزاي يصنع
                حاجة بنفسه.
              </motion.p>
            </Group>

            <Group className="mt-12 flex flex-wrap justify-center gap-4" amount={0.2}>
              {doors.map((d) => {
                const Icon = d.icon;
                return (
                  <motion.div
                    key={d.title}
                    variants={fadeUp}
                    className={`flex w-[calc(50%-8px)] flex-col items-center rounded-b-2xl rounded-t-[4.5rem] border-2 border-white bg-white px-3 pb-6 pt-9 text-center transition-colors duration-200 sm:w-[calc(33.333%-11px)] lg:w-[calc(20%-13px)] ${d.hover}`}
                  >
                    <span className={`grid h-14 w-14 place-items-center rounded-2xl ${d.box}`}>
                      <Icon size={28} strokeWidth={1.8} />
                    </span>
                    <h3 className="ab-display mt-4 text-lg font-bold text-[#3B3663]">
                      {d.title}
                    </h3>
                  </motion.div>
                );
              })}
            </Group>
          </div>
        </section>

        {/* ============ الفصل الثالث: الطفل هو البطل ============ */}
        <section className="px-5 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Group className="mx-auto max-w-2xl text-center">
              <motion.div variants={fadeUp}>
                <ChapterTag>الفصل الثالث</ChapterTag>
                <Title>هنا الطفل هو بطل الحكاية</Title>
              </motion.div>
            </Group>

            <Group className="mt-12 grid gap-4 lg:grid-cols-3" amount={0.1}>
              <motion.article
                variants={fadeUp}
                className="rounded-3xl border border-violet-100 bg-white p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-violet-100 text-violet-600">
                  <Users size={24} strokeWidth={1.8} />
                </span>
                <h3 className="ab-display mt-4 text-xl font-bold text-[#3B3663]">
                  من ٥ لـ ١٧ سنة
                </h3>
                <p className="mt-2 text-[15px] leading-loose text-[#6E6890]">
                  هنا الطفل من سن <Mark>٥ لـ ١٧ سنة</Mark> بيتعلم البرمجة..
                  لكن مش أي برمجة.
                </p>
              </motion.article>

              <motion.article
                variants={fadeUp}
                className="rounded-3xl border border-violet-100 bg-white p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-100 text-indigo-600">
                  <BookOpen size={24} strokeWidth={1.8} />
                </span>
                <h3 className="ab-display mt-4 text-xl font-bold text-[#3B3663]">
                  برمجة بطعم القصص
                </h3>
                <p className="mt-2 text-[15px] leading-loose text-[#6E6890]">
                  بيتعلمها من خلال <Mark>قصص الأنبياء</Mark>.. من القيم اللي
                  بتتربى في القلب، والكود اللي بيتبني في العقل.
                </p>
              </motion.article>

              <motion.article
                variants={fadeUp}
                className="rounded-3xl border border-violet-100 bg-white p-6"
              >
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-purple-100 text-purple-600">
                  <Compass size={24} strokeWidth={1.8} />
                </span>
                <h3 className="ab-display mt-4 text-xl font-bold text-[#3B3663]">
                  مرشدة مش ملقّنة
                </h3>
                <p className="mt-2 text-[15px] leading-loose text-[#6E6890]">
                  في عهد أكاديمي، الباشمهندسة مش بتلقّن.. بتوجّه وترشد. بتسيب
                  الطفل يبدع، وتتابع من بعيد. ولما يغلط؟ بتسيبه يحل الغلط
                  بنفسه.. لأنه ببساطة <Mark>بيتعلم يحل المشكلات</Mark>، وده
                  اللي بينعكس على حياته كلها.
                </p>
              </motion.article>
            </Group>
          </div>
        </section>

        {/* ============ الفصل الرابع: مش غريب ============ */}
        <section className="bg-gradient-to-b from-[#F5F1FD] to-[#EFE9FC] px-5 py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <Group className="text-center">
              <motion.div variants={fadeUp}>
                <ChapterTag>الفصل الرابع</ChapterTag>
                <Title>ومش غريب.. إنّ</Title>
              </motion.div>
            </Group>

            <Group className="mt-10 flex flex-col gap-4" amount={0.1}>
              {proofs.map((text, i) => (
                <motion.blockquote
                  key={text}
                  variants={fadeUp}
                  className={`flex items-start gap-4 rounded-3xl border bg-white p-6 ${
                    i % 2 === 0 ? "border-violet-100" : "border-indigo-100"
                  }`}
                >
                  <span
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${
                      i % 2 === 0
                        ? "bg-violet-100 text-violet-600"
                        : "bg-indigo-100 text-indigo-600"
                    }`}
                  >
                    <Quote size={18} strokeWidth={2.2} />
                  </span>
                  <p className="text-base font-medium leading-[2] text-[#4A4175] md:text-lg">
                    {text}
                  </p>
                </motion.blockquote>
              ))}
            </Group>
          </div>
        </section>

        {/* ============ الفصل الخامس: السر في التفاصيل ============ */}
        <section className="px-5 py-16 md:py-24">
          <div className="mx-auto max-w-5xl">
            <Group className="mx-auto max-w-2xl text-center">
              <motion.div variants={fadeUp}>
                <ChapterTag>الفصل الخامس</ChapterTag>
                <Title>السر في التفاصيل الصغيرة</Title>
              </motion.div>
              <motion.p variants={fadeUp} className="mt-3 text-lg font-semibold text-[#7863D0]">
                لأن هنا:
              </motion.p>
            </Group>

            <Group className="mt-10 grid gap-4 sm:grid-cols-2" amount={0.1}>
              {features.map((f) => {
                const Icon = f.icon;
                return (
                  <motion.div
                    key={f.text}
                    variants={fadeUp}
                    className="flex items-center gap-4 rounded-3xl border border-violet-100 bg-white p-5"
                  >
                    <span className={`grid h-14 w-14 shrink-0 place-items-center rounded-2xl ${f.box}`}>
                      <Icon size={26} strokeWidth={1.8} />
                    </span>
                    <p className="text-base font-semibold leading-relaxed text-[#3B3663] md:text-[17px]">
                      {f.text}
                    </p>
                  </motion.div>
                );
              })}
            </Group>
          </div>
        </section>

        {/* ============ الفصل السادس: كل Error خطوة للأمام ============ */}
        <section className="bg-[#2A2566] px-5 py-16 text-white md:py-24">
          <div className="mx-auto grid max-w-5xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <Group className="flex flex-col gap-4">
              <motion.div variants={fadeUp}>
                <ChapterTag dark>الفصل السادس</ChapterTag>
                <Title dark>
                  كل <span dir="ltr">Error</span> مش فشل..
                  <span className="block text-[#FFC24B]">
                    كل <span dir="ltr">Error</span> خطوة للأمام
                  </span>
                </Title>
              </motion.div>
              <motion.p variants={fadeUp} className="text-base font-light leading-[2.05] text-[#DAD6F2] md:text-lg">
                وهنا كمان بنحتفل <Mark tone="gold">بالمحاولة قبل النتيجة</Mark>،
                وبالتجربة قبل الإجابة الصح..
              </motion.p>
            </Group>

            {/* شاشة التجربة */}
            <Reveal className="overflow-hidden rounded-2xl border border-white/10 bg-[#221D55]">
              <div className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
              </div>

              <Group className="flex flex-col gap-4 p-5 md:p-6" amount={0.4}>
                <motion.div variants={fadeUp} className="flex items-start gap-3">
                  <AlertTriangle size={20} className="mt-1 shrink-0 text-amber-300" />
                  <p className="text-[15px] font-medium leading-relaxed text-amber-200">
                    <span dir="ltr">Error:</span> اللعبة ما اتحركتش..
                  </p>
                </motion.div>

                <motion.div variants={fadeUp} className="flex items-start gap-3">
                  <Lightbulb size={20} className="mt-1 shrink-0 text-violet-300" />
                  <p className="text-[15px] font-medium leading-relaxed text-violet-200">
                    الطفل بيفكر: طيب لو جربت حاجة تانية؟
                  </p>
                </motion.div>

                <motion.div variants={fadeUp} className="flex items-start gap-3">
                  <CheckCircle2 size={20} className="mt-1 shrink-0 text-emerald-300" />
                  <p className="text-[15px] font-medium leading-relaxed text-emerald-200">
                    <span dir="ltr">Success:</span> اللعبة اشتغلت.. وأنا عملتها بنفسي!
                  </p>
                </motion.div>
              </Group>
            </Reveal>
          </div>
        </section>

        {/* ============ الفصل السابع: نكمل الحكاية سوا ============ */}
        <section className="px-5 py-16 md:py-24">
          <div className="mx-auto max-w-3xl">
            <Group className="text-center">
              <motion.div variants={fadeUp}>
                <ChapterTag>الفصل السابع</ChapterTag>
                <Title>ونكمل الحكاية سوا</Title>
              </motion.div>

              <motion.p variants={fadeUp} className="mt-5 text-lg font-medium leading-[2.1] text-[#4A4175] md:text-xl">
                عهد أكاديمي.. مكان بيبني الطفل، ويلهم قلبه، ويعلّمه إنه يقف
                لوحده ويقول: <Mark>«أنا عملت ده بنفسي.»</Mark>
              </motion.p>
            </Group>

            <Reveal className="mt-10 rounded-[2rem] border border-violet-100 bg-white p-6 text-center md:p-10">
              <p className="text-base font-semibold text-[#7863D0]">للتواصل</p>

              <div className="mt-5 flex flex-col justify-center gap-3 sm:flex-row">
                <a
                  href={`https://wa.me/${WHATSAPP_NUMBER}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#E24A1E] px-6 py-3 text-[15px] font-semibold text-white transition-colors duration-300 hover:bg-violet-600"
                >
                  <WhatsAppIcon />
                  واتساب: <span dir="ltr">01121360736</span>
                </a>

                <a
                  href={FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-violet-200 bg-white px-6 py-3 text-[15px] font-semibold text-[#4A4175] transition-colors duration-300 hover:border-violet-600 hover:bg-violet-600 hover:text-white"
                >
                  <FacebookIcon />
                  فيسبوك: <span dir="ltr">3hd_academy</span>
                </a>
              </div>

              <p className="ab-display mt-8 text-xl font-bold text-[#6D5BD0] md:text-2xl">
                «وعهدنا.. أن نبني الجيل القادم.»
              </p>
            </Reveal>
          </div>
        </section>
      </main>
    </MotionConfig>
  );
}