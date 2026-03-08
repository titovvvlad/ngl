"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reachGoal, GOALS } from "@/lib/goals";
import { getNicheFromURL, type NicheKey } from "@/lib/niche";

const nicheOptions = [
  {
    value: "ecom",
    label: "Ecommerce",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M7 7H5L3 21H25L23 7H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M10 7C10 4.79 11.79 3 14 3C16.21 3 18 4.79 18 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 13H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    value: "auto",
    label: "Автодилеры",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 18H24M6 18L8 10H20L22 18M8 22H10M18 22H20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="9" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="19" cy="18" r="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    value: "med",
    label: "Медицина",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 6V22M6 14H22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="4" y="4" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    value: "edu",
    label: "Образование",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 5L3 11L14 17L25 11L14 5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M7 13.5V20.5C7 20.5 10 23 14 23C18 23 21 20.5 21 20.5V13.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: "realty",
    label: "Недвижимость",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M4 24V12L14 4L24 12V24H18V17H10V24H4Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    value: "finance",
    label: "Финансы",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="currentColor" strokeWidth="2" />
        <path d="M14 8V20M11 10.5C11 10.5 11.5 9 14 9C16.5 9 17 10.5 17 11.5C17 13 14 13.5 14 14C14 14.5 14 14 14 14C14 14 11 15 11 16.5C11 18 12.5 19 14 19C16.5 19 17 17.5 17 17.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

const volumeOptions = [
  { value: "до 100", label: "До 100" },
  { value: "100-500", label: "100 – 500" },
  { value: "500-1000", label: "500 – 1 000" },
  { value: "1000+", label: "Более 1 000" },
];

function formatPhone(raw: string): string {
  const d = raw.replace(/\D/g, "").slice(0, 11);
  if (d.length === 0) return "";
  let out = "+7";
  if (d.length > 1) out += " (" + d.slice(1, 4);
  if (d.length >= 4) out += ")";
  if (d.length > 4) out += " " + d.slice(4, 7);
  if (d.length > 7) out += "-" + d.slice(7, 9);
  if (d.length > 9) out += "-" + d.slice(9, 11);
  return out;
}

function rawDigits(phone: string): string {
  return phone.replace(/\D/g, "");
}

const slideVariants = {
  enter: { x: 60, opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: -60, opacity: 0 },
};

interface QuizFormProps {
  darkBg?: boolean;
  onSubmitted?: () => void;
}

export default function QuizForm({ darkBg = false, onSubmitted }: QuizFormProps) {
  const [step, setStep] = useState(1);
  const [niche, setNiche] = useState("");
  const [volume, setVolume] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const firedStart = useRef(false);

  useEffect(() => {
    const n = getNicheFromURL();
    if (n !== "default") {
      const match = nicheOptions.find((o) => o.value === n);
      if (match) setNiche(match.value);
    }
  }, []);

  const handleNicheSelect = (val: string) => {
    setNiche(val);
    if (!firedStart.current) {
      firedStart.current = true;
      reachGoal(GOALS.QUIZ_START);
    }
    setTimeout(() => setStep(2), 300);
  };

  const handleVolumeSelect = (val: string) => {
    setVolume(val);
    setTimeout(() => setStep(3), 300);
  };

  const handlePhoneChange = (raw: string) => {
    let digits = raw.replace(/\D/g, "");
    if (digits.length === 0) {
      setPhone("");
      return;
    }
    if (digits[0] === "8") digits = "7" + digits.slice(1);
    if (digits[0] !== "7") digits = "7" + digits;
    setPhone(formatPhone(digits));
    if (errors.phone) setErrors((p) => ({ ...p, phone: "" }));
  };

  const validate = useCallback((): boolean => {
    const e: Record<string, string> = {};
    if (name.trim().length < 2) e.name = "Минимум 2 символа";
    const digits = rawDigits(phone);
    if (digits.length < 11) e.phone = "Введите корректный номер";
    setErrors(e);
    return Object.keys(e).length === 0;
  }, [name, phone]);

  const handleSubmit = () => {
    if (!validate()) return;
    setSubmitting(true);
    reachGoal(GOALS.FORM_START);

    setTimeout(() => {
      console.log({ name, phone, website, niche, volume });
      reachGoal(GOALS.QUIZ_COMPLETE);
      reachGoal(GOALS.FORM_SUBMIT);
      setSubmitting(false);
      setSubmitted(true);
      onSubmitted?.();
    }, 1500);
  };

  const textColor = darkBg ? "text-white" : "text-dark";
  const subColor = darkBg ? "text-gray-400" : "text-secondary";
  const cardBg = darkBg ? "bg-white/5" : "bg-white";
  const cardBorder = darkBg ? "border-white/10" : "border-gray-200";
  const inputBg = darkBg
    ? "bg-white/5 border-white/10 text-white placeholder:text-gray-500"
    : "bg-white border-gray-200 text-dark placeholder:text-gray-400";

  if (submitted) {
    return (
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className={`rounded-card p-8 md:p-12 text-center ${cardBg} border ${cardBorder}`}
      >
        <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <path d="M8 16L14 22L24 10" stroke="#67E452" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h3 className={`text-2xl font-bold mb-3 ${textColor}`}>Спасибо!</h3>
        <p className={subColor}>
          Мы свяжемся с вами в течение 15 минут
        </p>
      </motion.div>
    );
  }

  return (
    <div id="quiz" className={`rounded-card p-6 md:p-8 ${cardBg} border ${cardBorder} shadow-[0_8px_40px_rgba(0,0,0,0.06)]`}>
      {/* Прогресс-бар */}
      <div className="flex items-center gap-2 mb-8">
        {[1, 2, 3].map((s) => (
          <div key={s} className="flex-1 flex items-center gap-2">
            <div
              className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${
                s <= step ? "bg-accent" : darkBg ? "bg-white/10" : "bg-gray-200"
              }`}
            />
          </div>
        ))}
        <span className={`text-xs font-medium ml-2 ${subColor}`}>
          {step}/3
        </span>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div
            key="step1"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
          >
            <h3 className={`text-xl md:text-2xl font-bold mb-6 ${textColor}`}>
              Выберите вашу нишу
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {nicheOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleNicheSelect(opt.value)}
                  className={`flex flex-col items-center gap-2 p-4 rounded-btn border-2 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    niche === opt.value
                      ? "border-accent bg-accent/10 text-accent"
                      : `${cardBorder} ${textColor} hover:border-accent/50`
                  }`}
                >
                  <span className={niche === opt.value ? "text-accent" : subColor}>
                    {opt.icon}
                  </span>
                  <span className="text-sm font-medium">{opt.label}</span>
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
          >
            <h3 className={`text-xl md:text-2xl font-bold mb-6 ${textColor}`}>
              Сколько лидов вам нужно в месяц?
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {volumeOptions.map((opt) => (
                <button
                  key={opt.value}
                  onClick={() => handleVolumeSelect(opt.value)}
                  className={`p-4 rounded-btn border-2 text-center font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                    volume === opt.value
                      ? "border-accent bg-accent/10 text-accent"
                      : `${cardBorder} ${textColor} hover:border-accent/50`
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setStep(1)}
              className={`mt-4 text-sm ${subColor} hover:text-accent transition-colors`}
            >
              ← Назад
            </button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            variants={slideVariants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
          >
            <h3 className={`text-xl md:text-2xl font-bold mb-6 ${textColor}`}>
              Куда отправить расчёт?
            </h3>
            <div className="flex flex-col gap-4">
              {/* Имя */}
              <div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: "" }));
                  }}
                  placeholder="Ваше имя"
                  className={`w-full px-4 py-3 rounded-input border transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${inputBg} ${
                    errors.name ? "!border-error" : ""
                  }`}
                />
                {errors.name && (
                  <p className="text-error text-xs mt-1">{errors.name}</p>
                )}
              </div>

              {/* Телефон */}
              <div>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => handlePhoneChange(e.target.value)}
                  placeholder="+7 (___) ___-__-__"
                  className={`w-full px-4 py-3 rounded-input border transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${inputBg} ${
                    errors.phone ? "!border-error" : ""
                  }`}
                />
                {errors.phone && (
                  <p className="text-error text-xs mt-1">{errors.phone}</p>
                )}
              </div>

              {/* Сайт */}
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="Ваш сайт (необязательно)"
                className={`w-full px-4 py-3 rounded-input border transition-colors focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent ${inputBg}`}
              />

              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="w-full bg-accent text-dark font-semibold py-3.5 rounded-btn hover:bg-accent/90 hover:shadow-[0_4px_24px_rgba(103,228,82,0.4)] transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                {submitting ? "Отправляем..." : "Получить бесплатный расчёт"}
              </button>
              <p className={`text-center text-xs ${subColor}`}>
                Перезвоним в течение 15 минут
              </p>
            </div>
            <button
              onClick={() => setStep(2)}
              className={`mt-4 text-sm ${subColor} hover:text-accent transition-colors`}
            >
              ← Назад
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
