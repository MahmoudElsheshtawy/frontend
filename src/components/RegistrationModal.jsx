
// import React, { useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";
// import { motion, AnimatePresence } from "framer-motion";
// import {
//   X,
//   Check,
//   ChevronDown,
//   ChevronLeft,
//   ChevronRight,
//   MessageCircle,
//   User,
//   Route,
//   Send,
//   Puzzle,
//   Code2,
//   Palette,
//   Globe,
//   Gamepad2,
//   Smartphone,
//   BarChart3,
//   HelpCircle,
//   Flag,
//   Rocket,
// } from "lucide-react";

// const FONT = "'Cairo', sans-serif";
// const EASE = [0.25, 0.1, 0.25, 1];
// const WHATSAPP_NUMBER = "201093482958";

// const C = {
//   purple: "#4B2D8F",
//   send: "#16A34A",
// };

// const STAGES = [
//   {
//     id: "foundation",
//     num: "المرحلة الأولى",
//     short: "التأسيس",
//     title: "مرحلة التأسيس",
//     color: "#D97706",
//     icon: Flag,
//     tracks: [
//       {
//         id: "scratch",
//         name: "كورس المبدعين",
//         en: "Scratch",
//         age: "5 - 10 سنوات",
//         icon: Puzzle,
//         color: "#8A5CF5",
//         bg: "#F1EAFE",
//       },
//       {
//         id: "python",
//         name: "كورس بايثون",
//         en: "Python",
//         age: "12 - 15 سنة",
//         icon: Code2,
//         color: "#3C8DD9",
//         bg: "#E6F2FD",
//       },
//       {
//         id: "art",
//         name: "كورس الفن الرقمي",
//         en: "Digital Art",
//         age: "7 - 15 سنة",
//         icon: Palette,
//         color: "#E64B9A",
//         bg: "#FFE9F3",
//       },
//     ],
//   },
//   {
//     id: "specialized",
//     num: "المرحلة الثانية",
//     short: "المسارات المتخصصة",
//     title: "المسارات المتخصصة",
//     color: "#0E86C8",
//     icon: Rocket,
//     tracks: [
//       {
//         id: "web",
//         name: "مسار تطوير الويب",
//         en: "Web Development",
//         age: "12 - 15 سنة",
//         icon: Globe,
//         color: "#E44D26",
//         bg: "#FFEDE8",
//       },
//       {
//         id: "games",
//         name: "مسار تطوير الألعاب",
//         en: "Game Development",
//         age: "12 - 17 سنة",
//         icon: Gamepad2,
//         color: "#7545D5",
//         bg: "#F1EAFE",
//       },
//       {
//         id: "mobile",
//         name: "مسار تطوير التطبيقات",
//         en: "Mobile Development",
//         age: "12 - 17 سنة",
//         icon: Smartphone,
//         color: "#0E9FD8",
//         bg: "#E4F6FD",
//       },
//       {
//         id: "data",
//         name: "مسار تحليل البيانات",
//         en: "Data Analysis",
//         age: "12 - 17 سنة",
//         icon: BarChart3,
//         color: "#25A765",
//         bg: "#E5F7EE",
//       },
//     ],
//   },
// ];

// const UNSURE = {
//   id: "unsure",
//   name: "لسه مش متأكد — محتاج استشارة",
//   en: "محتاج استشارة",
//   age: "هنساعدك تختار المناسب",
//   icon: HelpCircle,
//   color: "#6B6880",
//   bg: "#F1EFF5",
// };

// const AGES = Array.from({ length: 13 }, (_, i) => i + 5);

// const STEPS = [
//   { label: "بياناتك", icon: User },
//   { label: "اختر المسار", icon: Route },
//   { label: "الإرسال", icon: Send },
// ];

// const toLatinDigits = (value) =>
//   value.replace(/[٠-٩]/g, (digit) =>
//     "٠١٢٣٤٥٦٧٨٩".indexOf(digit)
//   );

// const cleanPhone = (value) => {
//   let digits = toLatinDigits(value).replace(/\D/g, "");

//   if (digits.startsWith("0020")) {
//     digits = digits.slice(4);
//   } else if (digits.startsWith("20") && digits.length > 10) {
//     digits = digits.slice(2);
//   }

//   if (digits.startsWith("0")) {
//     digits = digits.slice(1);
//   }

//   return digits;
// };

// const PHONE_OK = /^1[0125]\d{8}$/;

// const initial = {
//   childName: "",
//   age: "",
//   parentName: "",
//   phone: "",
// };

// const tileClass = (error) =>
//   `block h-[64px] w-full rounded-2xl border-2 px-4 pt-2 text-start transition-colors duration-200 focus-within:bg-white focus-within:border-[color:var(--a)] ${
//     error
//       ? "border-[#E64B4B] bg-white"
//       : "border-transparent bg-[#F3EFFB]"
//   }`;

// const tileLabel = "block text-[11px] font-extrabold leading-none";

// const tileInput =
//   "mt-1.5 h-7 w-full bg-transparent text-[15px] font-bold text-[#2B2540] outline-none placeholder:font-medium placeholder:text-[#B5AECB]";

// const Field = ({ error, children }) => (
//   <div className="min-w-0">
//     {children}

//     <AnimatePresence>
//       {error && (
//         <motion.p
//           initial={{ opacity: 0, y: -4 }}
//           animate={{ opacity: 1, y: 0 }}
//           exit={{ opacity: 0 }}
//           className="mt-1 text-xs font-bold text-[#E64B4B]"
//         >
//           {error}
//         </motion.p>
//       )}
//     </AnimatePresence>
//   </div>
// );

// const AgeSelect = ({ value, onChange, error, open, setOpen }) => {
//   const ref = useRef(null);

//   useEffect(() => {
//     if (!open) return;

//     const handler = (event) => {
//       if (ref.current && !ref.current.contains(event.target)) {
//         setOpen(false);
//       }
//     };

//     document.addEventListener("pointerdown", handler);

//     return () => {
//       document.removeEventListener("pointerdown", handler);
//     };
//   }, [open, setOpen]);

//   return (
//     <div ref={ref} className="relative">
//       <button
//         type="button"
//         onClick={() => setOpen(!open)}
//         aria-haspopup="listbox"
//         aria-expanded={open}
//         className={`${tileClass(error)} ${
//           open ? "!border-[color:var(--a)] !bg-white" : ""
//         }`}
//       >
//         <span
//           className={tileLabel}
//           style={{ color: "var(--a)" }}
//         >
//           عمر الطفل
//         </span>

//         <span className="mt-1.5 flex h-7 items-center justify-between">
//           <span
//             className={`text-[15px] font-bold ${
//               value
//                 ? "text-[#2B2540]"
//                 : "font-medium text-[#B5AECB]"
//             }`}
//           >
//             {value ? `${value} سنة` : "اختر العمر"}
//           </span>

//           <motion.span
//             animate={{ rotate: open ? 180 : 0 }}
//             transition={{ duration: 0.2 }}
//             className="text-[#9A94AE]"
//           >
//             <ChevronDown size={18} />
//           </motion.span>
//         </span>
//       </button>

//       <AnimatePresence>
//         {open && (
//           <motion.div
//             role="listbox"
//             initial={{ opacity: 0, y: 10, scale: 0.94 }}
//             animate={{ opacity: 1, y: 0, scale: 1 }}
//             exit={{ opacity: 0, y: 10, scale: 0.94 }}
//             transition={{ duration: 0.18, ease: EASE }}
//             style={{ transformOrigin: "bottom center" }}
//             className="absolute inset-x-0 bottom-full z-30 mb-2 rounded-2xl border border-[#E4DCF3] bg-white p-3 shadow-[0_20px_40px_-16px_rgba(45,20,105,0.45)]"
//           >
//             <p className="mb-2 text-[11px] font-extrabold text-[#9A94AE]">
//               اختر عمر الطفل
//             </p>

//             <div className="grid grid-cols-5 gap-1.5">
//               {AGES.map((age) => {
//                 const active = String(age) === String(value);

//                 return (
//                   <button
//                     key={age}
//                     type="button"
//                     role="option"
//                     aria-selected={active}
//                     onClick={() => {
//                       onChange(String(age));
//                       setOpen(false);
//                     }}
//                     className={`grid h-9 place-items-center rounded-xl text-sm font-black transition-colors ${
//                       active
//                         ? "text-white"
//                         : "bg-[#F3EFFB] text-[#2D1469] hover:bg-[#E7DEF8]"
//                     }`}
//                     style={
//                       active
//                         ? { backgroundColor: "var(--a)" }
//                         : undefined
//                     }
//                   >
//                     {age}
//                   </button>
//                 );
//               })}
//             </div>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </div>
//   );
// };

// const Stepper = ({ step, colors }) => (
//   <ol className="flex items-center">
//     {STEPS.map((item, index) => {
//       const number = index + 1;
//       const done = step > number;
//       const active = step === number;
//       const Icon = item.icon;
//       const color = colors[index];

//       return (
//         <React.Fragment key={item.label}>
//           <li className="flex shrink-0 items-center gap-2">
//             <motion.span
//               initial={false}
//               animate={{
//                 backgroundColor:
//                   done || active ? color : "#FFFFFF",
//                 color:
//                   done || active ? "#FFFFFF" : "#A79FC0",
//                 scale: active ? 1.08 : 1,
//                 boxShadow: active
//                   ? `0 0 0 4px ${color}33, 0 8px 16px -8px ${color}`
//                   : "0 0 0 2px #E4DCF3",
//               }}
//               transition={{ duration: 0.35, ease: EASE }}
//               className="grid h-9 w-9 shrink-0 place-items-center rounded-xl sm:h-10 sm:w-10 sm:rounded-[14px]"
//             >
//               {done ? (
//                 <Check size={19} strokeWidth={3.4} />
//               ) : (
//                 <Icon size={18} strokeWidth={2.4} />
//               )}
//             </motion.span>

//             <motion.span
//               initial={false}
//               animate={{
//                 color: active || done ? color : "#9A94AE",
//               }}
//               transition={{ duration: 0.35 }}
//               className={`whitespace-nowrap text-[12px] font-extrabold sm:text-[13px] ${
//                 active ? "block" : "hidden sm:block"
//               }`}
//             >
//               {item.label}
//             </motion.span>
//           </li>

//           {index < STEPS.length - 1 && (
//             <li
//               aria-hidden
//               className="relative mx-2 h-1.5 min-w-[12px] flex-1 overflow-hidden rounded-full bg-[#E4DCF3] sm:mx-3"
//             >
//               <motion.span
//                 className="absolute right-0 top-0 h-full rounded-full"
//                 initial={false}
//                 animate={{
//                   width: step > number ? "100%" : "0%",
//                   backgroundColor: colors[index + 1],
//                 }}
//                 transition={{ duration: 0.45, ease: EASE }}
//               />
//             </li>
//           )}
//         </React.Fragment>
//       );
//     })}
//   </ol>
// );

// const TrackRow = ({
//   track,
//   selected,
//   onSelect,
//   color,
//   dashed = false,
// }) => {
//   const Icon = track.icon;

//   return (
//     <button
//       type="button"
//       role="checkbox"
//       aria-checked={selected}
//       onClick={() => onSelect(track)}
//       className={`flex min-h-[58px] w-full items-center gap-2.5 rounded-2xl border-2 px-3 py-2 text-start transition-all duration-200 ${
//         dashed && !selected ? "border-dashed" : ""
//       } ${selected ? "" : "hover:border-[#CBBBEA]"}`}
//       style={{
//         borderColor: selected ? color : "#E4DCF3",
//         backgroundColor: selected ? `${color}12` : "#FFFFFF",
//       }}
//     >
//       <span
//         className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-md border-2 transition-all duration-200"
//         style={{
//           borderColor: selected ? color : "#CFC5E6",
//           backgroundColor: selected ? color : "#FFFFFF",
//         }}
//       >
//         <Check
//           size={14}
//           strokeWidth={4}
//           className={selected ? "text-white" : "text-transparent"}
//         />
//       </span>

//       <span
//         className="grid h-9 w-9 shrink-0 place-items-center rounded-xl"
//         style={{
//           backgroundColor: track.bg,
//           color: track.color,
//         }}
//       >
//         <Icon size={19} strokeWidth={2.2} />
//       </span>

//       <span className="min-w-0 flex-1">
//         <span className="block text-[13px] font-black leading-[1.35] text-[#2D1469]">
//           {track.name}
//         </span>

//         <span className="mt-0.5 block text-[11px] font-bold leading-[1.4] text-[#7B7592]">
//           {track.age || track.en}
//         </span>
//       </span>
//     </button>
//   );
// };

// const Title = ({ children, sub }) => (
//   <div className="mb-4">
//     <h3 className="text-lg font-black text-[#2D1469] sm:text-[22px]">
//       {children}
//     </h3>

//     <p className="mt-0.5 text-[13px] font-semibold text-[#6B6880]">
//       {sub}
//     </p>
//   </div>
// );

// const InfoTile = ({ label, value, ltr }) => (
//   <div className="min-w-0 rounded-2xl bg-[#F3EFFB] px-4 py-2.5">
//     <span className="block text-[11px] font-bold text-[#7B7592]">
//       {label}
//     </span>

//     <span
//       dir={ltr ? "ltr" : undefined}
//       className="mt-0.5 block truncate text-start text-sm font-black text-[#2D1469]"
//     >
//       {value}
//     </span>
//   </div>
// );

// const RegistrationModal = ({ onClose }) => {
//   const [step, setStep] = useState(1);
//   const [dir, setDir] = useState(1);
//   const [form, setForm] = useState(initial);
//   const [errors, setErrors] = useState({});
//   const [stageId, setStageId] = useState("foundation");
//   const [track, setTrack] = useState(null);
//   const [trackError, setTrackError] = useState("");
//   const [ageOpen, setAgeOpen] = useState(false);

//   const firstRef = useRef(null);
//   const ageOpenRef = useRef(false);

//   ageOpenRef.current = ageOpen;

//   const stage = STAGES.find((item) => item.id === stageId);

//   const stepColors = [C.purple, stage.color, C.send];
//   const accent = stepColors[step - 1];

//   const trackStage =
//     track && track.id !== "unsure"
//       ? STAGES.find((item) =>
//           item.tracks.some((t) => t.id === track.id)
//         )
//       : null;

//   useEffect(() => {
//     const previousOverflow = document.body.style.overflow;

//     document.body.style.overflow = "hidden";

//     const handleKey = (event) => {
//       if (event.key !== "Escape") return;

//       if (ageOpenRef.current) {
//         setAgeOpen(false);
//       } else {
//         onClose();
//       }
//     };

//     window.addEventListener("keydown", handleKey);

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       window.removeEventListener("keydown", handleKey);
//     };
//   }, [onClose]);

//   useEffect(() => {
//     if (step === 1) {
//       firstRef.current?.focus();
//     }

//     setAgeOpen(false);
//   }, [step]);

//   const set = (key) => (event) => {
//     setForm((current) => ({
//       ...current,
//       [key]: event.target.value,
//     }));

//     if (errors[key]) {
//       setErrors((current) => ({
//         ...current,
//         [key]: undefined,
//       }));
//     }
//   };

//   const setAge = (value) => {
//     setForm((current) => ({
//       ...current,
//       age: value,
//     }));

//     if (errors.age) {
//       setErrors((current) => ({
//         ...current,
//         age: undefined,
//       }));
//     }
//   };

//   const go = (number) => {
//     setDir(number > step ? 1 : -1);
//     setStep(number);
//   };

//   const validateStep1 = () => {
//     const currentErrors = {};

//     if (form.childName.trim().length < 2) {
//       currentErrors.childName = "اكتب اسم الطالب";
//     }

//     if (form.parentName.trim().length < 2) {
//       currentErrors.parentName = "اكتب اسم ولي الأمر";
//     }

//     if (!PHONE_OK.test(cleanPhone(form.phone))) {
//       currentErrors.phone = "اكتب رقم واتساب مصري صحيح";
//     }

//     if (!form.age) {
//       currentErrors.age = "اختر عمر الطفل";
//     }

//     setErrors(currentErrors);

//     return Object.keys(currentErrors).length === 0;
//   };

//   const chooseTrack = (selectedTrack, selectedStage) => {
//     setTrack(selectedTrack);
//     setTrackError("");

//     if (selectedStage) {
//       setStageId(selectedStage.id);
//     }
//   };

//   const changeStage = (id) => {
//     setStageId(id);

//     const selectedStage = STAGES.find((item) => item.id === id);

//     if (
//       track &&
//       track.id !== "unsure" &&
//       !selectedStage.tracks.some((item) => item.id === track.id)
//     ) {
//       setTrack(null);
//     }
//   };

//   const phoneIntl = `+20${cleanPhone(form.phone)}`;

//   const buildMessage = () => {
//     const courseDetails =
//       track.id === "unsure"
//         ? [`• ${track.en}`]
//         : [
//             `• المرحلة: ${trackStage.num} — ${trackStage.title}`,
//             `• الكورس: ${track.name} (${track.en})`,
//           ];

//     return [
//       "*طلب تسجيل جديد — عهد أكاديمي* 🎓",
//       "",
//       "👦 *بيانات الطالب*",
//       `• الاسم: ${form.childName.trim()}`,
//       `• العمر: ${form.age} سنة`,
//       "",
//       "👨‍👩‍👦 *بيانات ولي الأمر*",
//       `• الاسم: ${form.parentName.trim()}`,
//       `• واتساب: ${phoneIntl}`,
//       "",
//       "📚 *المسار المطلوب*",
//       ...courseDetails,
//       "",
//       "برجاء التواصل معنا لتأكيد الحجز 🙏",
//     ].join("\n");
//   };

//   const send = () => {
//     const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
//       buildMessage()
//     )}`;

//     window.open(url, "_blank", "noopener,noreferrer");
//     onClose();
//   };

//   const onPrimary = () => {
//     if (step === 1) {
//       if (validateStep1()) {
//         go(2);
//       }
//     } else if (step === 2) {
//       if (!track) {
//         setTrackError("اختر كورس أو مسار عشان تكمّل");
//         return;
//       }

//       go(3);
//     } else {
//       send();
//     }
//   };

//   const variants = {
//     enter: (direction) => ({
//       opacity: 0,
//       x: direction * -26,
//     }),
//     center: {
//       opacity: 1,
//       x: 0,
//     },
//     exit: (direction) => ({
//       opacity: 0,
//       x: direction * 26,
//     }),
//   };

//   return createPortal(
//     <motion.div
//       dir="rtl"
//       role="dialog"
//       aria-modal="true"
//       aria-label="تسجيل طفل جديد"
//       style={{ fontFamily: FONT }}
//       className="fixed inset-0 z-[80] flex items-center justify-center p-0 lg:p-6"
//       initial={{ opacity: 0 }}
//       animate={{ opacity: 1 }}
//       exit={{ opacity: 0 }}
//       transition={{ duration: 0.25 }}
//     >
//       <div
//         onClick={onClose}
//         className="absolute inset-0 bg-[#1D1433]/35 backdrop-blur-xl"
//       />

//       <motion.div
//         initial={{
//           opacity: 0,
//           scale: 0.96,
//           y: 18,
//         }}
//         animate={{
//           opacity: 1,
//           scale: 1,
//           y: 0,
//         }}
//         exit={{
//           opacity: 0,
//           scale: 0.97,
//           y: 10,
//         }}
//         transition={{
//           duration: 0.3,
//           ease: EASE,
//         }}
//         style={{ "--a": accent }}
//         className="relative flex h-[100dvh] w-full flex-col overflow-hidden bg-white shadow-[0_30px_80px_-20px_rgba(29,20,51,0.55)] sm:rounded-[28px] lg:h-[min(92dvh,680px)] lg:w-[50vw] lg:max-w-[760px]"
//       >
//         <motion.div
//           initial={false}
//           animate={{ backgroundColor: accent }}
//           transition={{ duration: 0.4 }}
//           className="h-1.5 w-full shrink-0"
//         />

//         {/* Header */}
//         <motion.div
//           initial={false}
//           animate={{ backgroundColor: `${accent}14` }}
//           transition={{ duration: 0.4 }}
//           className="relative shrink-0 overflow-hidden px-4 pb-4 pt-3 sm:px-8"
//         >
//           <motion.span
//             aria-hidden
//             initial={false}
//             animate={{ backgroundColor: `${accent}22` }}
//             transition={{ duration: 0.4 }}
//             className="pointer-events-none absolute -left-10 -top-14 h-36 w-36 rounded-full"
//           />

//           <motion.span
//             aria-hidden
//             initial={false}
//             animate={{ backgroundColor: `${accent}18` }}
//             transition={{ duration: 0.4 }}
//             className="pointer-events-none absolute -bottom-12 right-6 h-24 w-24 rotate-12 rounded-[28px]"
//           />

//           <div className="relative z-10 flex items-center justify-between">
//             <span className="text-[14px] font-black text-[#2D1469]">
//               سجّل طفلك في عهد أكاديمي
//             </span>

//             <button
//               type="button"
//               onClick={onClose}
//               aria-label="إغلاق"
//               className="grid h-9 w-9 place-items-center rounded-full bg-white/80 text-[#6B6880] transition-colors hover:bg-white hover:text-[#2D1469]"
//             >
//               <X size={19} />
//             </button>
//           </div>

//           <div className="relative z-10 mt-3">
//             <Stepper step={step} colors={stepColors} />
//           </div>
//         </motion.div>

//         {/* Content */}
//         <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain px-4 py-5 sm:px-8">
//           <AnimatePresence
//             mode="wait"
//             custom={dir}
//             initial={false}
//           >
//             <motion.div
//               key={step}
//               custom={dir}
//               variants={variants}
//               initial="enter"
//               animate="center"
//               exit="exit"
//               transition={{
//                 duration: 0.22,
//                 ease: EASE,
//               }}
//             >
//               {/* Step 1 */}
//               {step === 1 && (
//                 <div>
//                   <Title sub="هنستخدم بياناتك للتواصل وتأكيد الحجز.">
//                     أدخل بياناتك للبدء
//                   </Title>

//                   <div className="grid gap-3.5 sm:grid-cols-2">
//                     <Field error={errors.childName}>
//                       <label className={tileClass(errors.childName)}>
//                         <span
//                           className={tileLabel}
//                           style={{ color: "var(--a)" }}
//                         >
//                           اسم الطالب
//                         </span>

//                         <input
//                           ref={firstRef}
//                           value={form.childName}
//                           onChange={set("childName")}
//                           placeholder="الاسم بالكامل"
//                           className={tileInput}
//                         />
//                       </label>
//                     </Field>

//                     <Field error={errors.parentName}>
//                       <label className={tileClass(errors.parentName)}>
//                         <span
//                           className={tileLabel}
//                           style={{ color: "var(--a)" }}
//                         >
//                           اسم ولي الأمر
//                         </span>

//                         <input
//                           value={form.parentName}
//                           onChange={set("parentName")}
//                           placeholder="اسمك"
//                           className={tileInput}
//                         />
//                       </label>
//                     </Field>

//                     <Field error={errors.phone}>
//                       <label className={tileClass(errors.phone)}>
//                         <span
//                           className={tileLabel}
//                           style={{ color: "var(--a)" }}
//                         >
//                           رقم الواتساب
//                         </span>

//                         <span
//                           dir="ltr"
//                           className="mt-1.5 flex h-7 items-center gap-2"
//                         >
//                           <span className="flex shrink-0 items-center gap-1.5 border-r border-[#D9CEF0] pr-2 text-sm font-black text-[#2D1469]">
//                             <span className="text-base leading-none">
//                               🇪🇬
//                             </span>
//                             +20
//                           </span>

//                           <input
//                             type="tel"
//                             inputMode="tel"
//                             value={form.phone}
//                             onChange={set("phone")}
//                             placeholder="1012345678"
//                             className="h-7 min-w-0 flex-1 bg-transparent text-[15px] font-bold text-[#2B2540] outline-none placeholder:font-medium placeholder:text-[#B5AECB]"
//                           />
//                         </span>
//                       </label>
//                     </Field>

//                     <Field error={errors.age}>
//                       <AgeSelect
//                         value={form.age}
//                         onChange={setAge}
//                         error={errors.age}
//                         open={ageOpen}
//                         setOpen={setAgeOpen}
//                       />
//                     </Field>
//                   </div>
//                 </div>
//               )}

//               {/* Step 2 */}
//               {step === 2 && (
//                 <div>
//                   <Title sub="اختر كورس واحد. القسم غير المختار بيفضل خافت لحد ما تضغط عليه.">
//                     اختر المسار المناسب
//                   </Title>

//                   <div className="grid gap-3 md:grid-cols-2">
//                     {STAGES.map((item) => {
//                       const Icon = item.icon;
//                       const active = item.id === stageId;

//                       return (
//                         <div
//                           key={item.id}
//                           className={`rounded-3xl border-2 p-2.5 transition-all duration-300 ${
//                             active
//                               ? ""
//                               : "opacity-50 saturate-50 hover:opacity-80"
//                           }`}
//                           style={{
//                             borderColor: active
//                               ? item.color
//                               : "#E4DCF3",
//                             backgroundColor: active
//                               ? `${item.color}0D`
//                               : "#FAF8FE",
//                           }}
//                         >
//                           <button
//                             type="button"
//                             onClick={() => changeStage(item.id)}
//                             aria-pressed={active}
//                             className="mb-2 flex w-full items-center gap-2.5 px-1 py-1 text-start"
//                           >
//                             <span
//                               className="grid h-9 w-9 shrink-0 place-items-center rounded-xl transition-all duration-300"
//                               style={{
//                                 backgroundColor: active
//                                   ? item.color
//                                   : `${item.color}22`,
//                                 color: active
//                                   ? "#FFFFFF"
//                                   : item.color,
//                               }}
//                             >
//                               <Icon size={18} strokeWidth={2.4} />
//                             </span>

//                             <span className="min-w-0 flex-1">
//                               <span
//                                 className="block text-[11px] font-extrabold leading-none"
//                                 style={{ color: item.color }}
//                               >
//                                 {item.num}
//                               </span>

//                               <span className="mt-1 block text-[14px] font-black leading-tight text-[#2D1469]">
//                                 {item.short}
//                               </span>
//                             </span>
//                           </button>

//                           <div className="flex flex-col gap-2">
//                             {item.tracks.map((trackItem) => (
//                               <TrackRow
//                                 key={trackItem.id}
//                                 track={trackItem}
//                                 color={item.color}
//                                 selected={track?.id === trackItem.id}
//                                 onSelect={(selectedTrack) =>
//                                   chooseTrack(selectedTrack, item)
//                                 }
//                               />
//                             ))}
//                           </div>
//                         </div>
//                       );
//                     })}
//                   </div>

//                   <div className="mt-3">
//                     <TrackRow
//                       dashed
//                       track={UNSURE}
//                       color={C.purple}
//                       selected={track?.id === "unsure"}
//                       onSelect={(selectedTrack) =>
//                         chooseTrack(selectedTrack)
//                       }
//                     />
//                   </div>

//                   <AnimatePresence>
//                     {trackError && (
//                       <motion.p
//                         initial={{ opacity: 0, y: -4 }}
//                         animate={{ opacity: 1, y: 0 }}
//                         exit={{ opacity: 0 }}
//                         className="mt-2.5 text-center text-xs font-bold text-[#E64B4B]"
//                       >
//                         {trackError}
//                       </motion.p>
//                     )}
//                   </AnimatePresence>
//                 </div>
//               )}

//               {/* Step 3 */}
//               {step === 3 && track && (
//                 <div>
//                   <Title sub="هيتفتح الواتساب والرسالة جاهزة، وتضغط إرسال بس.">
//                     راجع بياناتك وابعتها
//                   </Title>

//                   <div
//                     className="flex items-center gap-3 rounded-2xl border-2 p-3"
//                     style={{
//                       borderColor: trackStage
//                         ? trackStage.color
//                         : C.purple,
//                       backgroundColor: `${
//                         trackStage ? trackStage.color : C.purple
//                       }10`,
//                     }}
//                   >
//                     <span
//                       className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl"
//                       style={{
//                         backgroundColor: track.bg,
//                         color: track.color,
//                       }}
//                     >
//                       <track.icon size={24} strokeWidth={2.2} />
//                     </span>

//                     <div className="min-w-0 flex-1">
//                       <span className="block text-[15px] font-black leading-tight text-[#2D1469]">
//                         {track.id === "unsure"
//                           ? "محتاج استشارة"
//                           : track.name}
//                       </span>

//                       <span className="mt-0.5 block text-xs font-bold text-[#7B7592]">
//                         {track.id === "unsure"
//                           ? "هنساعدك تختار المناسب"
//                           : track.en}
//                       </span>
//                     </div>

//                     <span
//                       className="shrink-0 rounded-full px-3 py-1 text-[11px] font-black text-white"
//                       style={{
//                         backgroundColor: trackStage
//                           ? trackStage.color
//                           : C.purple,
//                       }}
//                     >
//                       {trackStage
//                         ? trackStage.num
//                         : "استشارة"}
//                     </span>
//                   </div>

//                   <div className="mt-2.5 grid grid-cols-2 gap-2.5">
//                     <InfoTile
//                       label="اسم الطالب"
//                       value={form.childName.trim()}
//                     />

//                     <InfoTile
//                       label="العمر"
//                       value={`${form.age} سنة`}
//                     />

//                     <InfoTile
//                       label="ولي الأمر"
//                       value={form.parentName.trim()}
//                     />

//                     <InfoTile
//                       label="واتساب"
//                       value={phoneIntl}
//                       ltr
//                     />
//                   </div>
//                 </div>
//               )}
//             </motion.div>
//           </AnimatePresence>
//         </div>

//         {/* Footer */}
//         <div className="shrink-0 border-t border-[#EDE6F8] bg-white px-4 pb-[max(1rem,env(safe-area-inset-bottom))] pt-3 sm:px-8">
//           <AnimatePresence initial={false}>
//             {step === 2 && track && (
//               <motion.div
//                 initial={{ height: 0, opacity: 0 }}
//                 animate={{ height: "auto", opacity: 1 }}
//                 exit={{ height: 0, opacity: 0 }}
//                 transition={{ duration: 0.2 }}
//                 className="overflow-hidden"
//               >
//                 <div className="mb-2.5 flex items-center gap-2 text-[13px] font-extrabold text-[#2D1469]">
//                   <span
//                     className="h-2.5 w-2.5 shrink-0 rounded-full"
//                     style={{
//                       backgroundColor: trackStage
//                         ? trackStage.color
//                         : C.purple,
//                     }}
//                   />

//                   <span className="text-[#7B7592]">
//                     اخترت:
//                   </span>

//                   <span className="truncate">
//                     {trackStage
//                       ? `${trackStage.short} · ${track.name}`
//                       : "محتاج استشارة"}
//                   </span>
//                 </div>
//               </motion.div>
//             )}
//           </AnimatePresence>

//           <div className="flex items-center gap-2.5 sm:gap-3">
//             {step > 1 && (
//               <button
//                 type="button"
//                 onClick={() => go(step - 1)}
//                 aria-label="رجوع"
//                 className="flex h-12 shrink-0 items-center justify-center gap-1 rounded-full border-2 border-[#E4DCF3] px-3.5 text-sm font-extrabold text-[#6B6880] transition-colors hover:border-[#B9A6E6] hover:text-[#2D1469] sm:px-5"
//               >
//                 <ChevronRight size={17} />
//                 <span>رجوع</span>
//               </button>
//             )}

//             <motion.button
//               type="button"
//               onClick={onPrimary}
//               initial={false}
//               animate={{ backgroundColor: accent }}
//               transition={{ duration: 0.4 }}
//               whileTap={{ scale: 0.98 }}
//               className="group flex h-12 min-w-0 flex-1 items-center justify-center gap-2 rounded-full px-4 text-[14px] font-black text-white shadow-[0_12px_24px_-12px_rgba(29,20,51,0.6)] hover:brightness-110 sm:text-[15px]"
//             >
//               <span className="truncate">
//                 {step === 1 && (
//                   <>
//                     التالي
//                     <span className="hidden sm:inline">
//                       {" "}— اختر المسار
//                     </span>
//                   </>
//                 )}

//                 {step === 2 && (
//                   <>
//                     التالي
//                     <span className="hidden sm:inline">
//                       {" "}— مراجعة وإرسال
//                     </span>
//                   </>
//                 )}

//                 {step === 3 && (
//                   <>
//                     ابعت
//                     <span className="hidden sm:inline">
//                       {" "}الطلب
//                     </span>
//                     {" "}على الواتساب
//                   </>
//                 )}
//               </span>

//               {step < 3 ? (
//                 <ChevronLeft
//                   size={18}
//                   className="shrink-0 transition-transform duration-300 group-hover:-translate-x-1"
//                 />
//               ) : (
//                 <MessageCircle
//                   size={19}
//                   strokeWidth={2.4}
//                   className="shrink-0"
//                 />
//               )}
//             </motion.button>
//           </div>
//         </div>
//       </motion.div>
//     </motion.div>,
//     document.body
//   );
// };

// export default RegistrationModal;
// // 