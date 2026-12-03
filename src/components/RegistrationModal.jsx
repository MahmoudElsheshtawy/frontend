const RegistrationModal = ({ onClose }) => {
  const [parentName, setParentName] = useState("");
  const [studentName, setStudentName] = useState("");
  const [phone, setPhone] = useState("");
  const [age, setAge] = useState("");
  const [errors, setErrors] = useState({});
  const [shakeFields, setShakeFields] = useState(false);

  const ages = Array.from({ length: 13 }, (_, index) => index + 5);

  const clearError = (field) => {
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!parentName.trim()) newErrors.parentName = "من فضلك أدخل اسم ولي الأمر";
    if (!studentName.trim()) newErrors.studentName = "من فضلك أدخل اسم الطالب";
    if (!phone.trim()) {
      newErrors.phone = "من فضلك أدخل رقم الواتساب";
    } else if (phone.length < 10) {
      newErrors.phone = "من فضلك أدخل رقم واتساب صحيح";
    }
    if (!age) newErrors.age = "من فضلك اختر عمر الطالب";

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      setShakeFields(true);
      window.setTimeout(() => setShakeFields(false), 500);
      return false;
    }
    return true;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    const parentPhone = phone.startsWith("0")
      ? `+20${phone.slice(1)}`
      : `+20${phone}`;

    const message = `
🎓 طلب حجز حصة تجريبية - عهد أكاديمي

👨‍👩‍👧 اسم ولي الأمر: ${parentName}

👦 اسم الطالب: ${studentName}

🎂 عمر الطالب: ${age} سنة

📱 رقم التواصل: ${parentPhone}

نرجو التواصل لتحديد موعد الحصة التجريبية.
`;

    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    onClose();
  };

  const fieldClass = (field) =>
    `h-14 w-full rounded-2xl border-2 px-4 text-sm outline-none transition-all duration-300 ${
      errors[field]
        ? "border-red-500 bg-red-50 text-red-900 placeholder:text-red-300 focus:ring-2 focus:ring-red-300"
        : "border-transparent bg-[#F5F1FB] text-[#2D1469] placeholder:text-[#AAA0BE] focus:border-[#4D2B91] focus:ring-2 focus:ring-[#4D2B91]/20"
    }`;

  const ErrorMessage = ({ field }) =>
    errors[field] ? (
      <motion.p
        initial={{ opacity: 0, y: -5 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -5 }}
        className="mt-2 text-xs font-bold text-red-500"
        role="alert"
      >
        ⚠ {errors[field]}
      </motion.p>
    ) : null;

  const shakeAnimation = shakeFields
    ? { x: [0, -6, 6, -5, 5, 0] }
    : { x: 0 };

  return (
    <motion.div
      dir="rtl"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#21113f]/50 p-4 backdrop-blur-md"
      style={{ fontFamily: FONT }}
    >
      <motion.div
        initial={{ opacity: 0, y: 35, scale: 0.94 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 25, scale: 0.95 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[520px] overflow-hidden rounded-[26px] bg-white shadow-2xl"
      >
        <div className="h-1.5 bg-[#4D2B91]" />

        <div className="flex items-center justify-between bg-[#F4F0FB] px-5 py-5 sm:px-6">
          <div>
            <h2 className="text-lg font-black text-[#2D1469] sm:text-xl">
              احجز حصة تجريبية
            </h2>
            <p className="mt-1 text-xs text-[#89809E]">
              سجّل بيانات طفلك وسنتواصل معك قريبًا
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-[#777] transition hover:bg-red-50 hover:text-red-500"
          >
            <X size={19} />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-5 p-5 sm:p-6">
          {/* Parent Name */}
          <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
            <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
              <Users size={17} /> اسم ولي الأمر
            </label>
            <input
              type="text"
              value={parentName}
              onChange={(e) => {
                setParentName(e.target.value);
                if (e.target.value.trim()) clearError("parentName");
              }}
              placeholder="اسم الأب أو الأم"
              aria-invalid={Boolean(errors.parentName)}
              className={fieldClass("parentName")}
            />
            <AnimatePresence><ErrorMessage field="parentName" /></AnimatePresence>
          </motion.div>

          {/* Student Name */}
          <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
            <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
              <User size={17} /> اسم الطالب
            </label>
            <input
              type="text"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                if (e.target.value.trim()) clearError("studentName");
              }}
              placeholder="اسم الطالب بالكامل"
              aria-invalid={Boolean(errors.studentName)}
              className={fieldClass("studentName")}
            />
            <AnimatePresence><ErrorMessage field="studentName" /></AnimatePresence>
          </motion.div>

          {/* Phone */}
          <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
            <label className="mb-2 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
              <Phone size={17} /> رقم الواتساب
            </label>
            <div
              className={`flex h-14 items-center rounded-2xl border-2 px-4 transition-all duration-300 ${
                errors.phone
                  ? "border-red-500 bg-red-50 focus-within:ring-2 focus-within:ring-red-300"
                  : "border-transparent bg-[#F5F1FB] focus-within:border-[#4D2B91] focus-within:ring-2 focus-within:ring-[#4D2B91]/20"
              }`}
            >
              <span
                dir="ltr"
                className={`shrink-0 border-l pl-3 text-sm font-black ${
                  errors.phone ? "border-red-200 text-red-500" : "border-[#DDD4EB] text-[#2D1469]"
                }`}
              >
                +20
              </span>
              <input
                type="tel"
                dir="ltr"
                value={phone}
                onChange={(e) => {
                  const value = e.target.value.replace(/\D/g, "").slice(0, 11);
                  setPhone(value);
                  if (value.length >= 10) clearError("phone");
                  else if (errors.phone) {
                    setErrors((prev) => ({
                      ...prev,
                      phone: value ? "رقم الواتساب غير مكتمل" : "من فضلك أدخل رقم الواتساب",
                    }));
                  }
                }}
                placeholder="1012345678"
                aria-invalid={Boolean(errors.phone)}
                className={`min-w-0 flex-1 bg-transparent px-3 text-sm outline-none placeholder:text-[#AAA0BE] ${
                  errors.phone ? "text-red-900 placeholder:text-red-300" : "text-[#2D1469]"
                }`}
              />
            </div>
            <AnimatePresence><ErrorMessage field="phone" /></AnimatePresence>
          </motion.div>

          {/* Age Selection */}
          <motion.div animate={shakeAnimation} transition={{ duration: 0.4 }}>
            <label className="mb-3 flex items-center gap-2 text-sm font-bold text-[#4D2B91]">
              <CalendarDays size={17} /> عمر الطالب
            </label>
            <div className="flex flex-wrap gap-2">
              {ages.map((item) => {
                const selected = age === String(item);
                return (
                  <motion.button
                    key={item}
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={() => {
                      setAge(String(item));
                      clearError("age");
                    }}
                    aria-pressed={selected}
                    className={`relative flex h-10 w-10 items-center justify-center overflow-hidden rounded-xl border-2 text-sm font-bold transition-all duration-200 ${
                      selected
                        ? "border-[#4D2B91] bg-[#4D2B91] text-white shadow-md shadow-[#4D2B91]/25"
                        : errors.age
                        ? "border-red-300 bg-red-50 text-red-500 hover:bg-red-100"
                        : "border-transparent bg-[#F3EFFB] text-[#4D2B91] hover:bg-[#E8DFF7]"
                    }`}
                  >
                    {selected && (
                      <motion.span
                        layoutId="selectedAge"
                        className="absolute inset-0 rounded-xl bg-[#4D2B91]"
                        transition={{ type: "spring", stiffness: 450, damping: 30 }}
                      />
                    )}
                    <span className="relative z-10">{item}</span>
                  </motion.button>
                );
              })}
            </div>
            <AnimatePresence mode="wait">
              {errors.age ? (
                <ErrorMessage field="age" />
              ) : age ? (
                <motion.p
                  key={age}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="mt-3 text-xs font-bold text-[#4D2B91]"
                >
                  ✓ تم اختيار عمر {age} سنة
                </motion.p>
              ) : null}
            </AnimatePresence>
          </motion.div>

          {/* Submit Button */}
          <motion.button
            type="submit"
            whileHover={{ y: -2 }}
            whileTap={{ scale: 0.98 }}
            animate={shakeFields ? { x: [0, -6, 6, -5, 5, 0] } : { x: 0 }}
            transition={{ duration: 0.4 }}
            className="flex h-14 w-full items-center justify-center gap-2 rounded-full bg-[#4D2B91] text-base font-black text-white shadow-lg shadow-[#4D2B91]/20 transition hover:bg-[#3D2079]"
          >
            احجز الحصة التجريبية
            <span className="text-lg">←</span>
          </motion.button>

          <p className="text-center text-[11px] text-[#9990AA]">
            بياناتك تستخدم فقط للتواصل معك بخصوص الحجز.
          </p>
        </form>
      </motion.div>
    </motion.div>
  );
};

export default RegistrationModal;