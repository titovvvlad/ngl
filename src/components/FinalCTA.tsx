"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import QuizForm from "./QuizForm";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { reachGoal, GOALS } from "@/lib/goals";

function useCountdown() {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0 });

  useEffect(() => {
    const calc = () => {
      const now = new Date();
      const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);
      const diff = Math.max(0, endOfMonth.getTime() - now.getTime());
      const days = Math.floor(diff / 86400000);
      const hours = Math.floor((diff % 86400000) / 3600000);
      const minutes = Math.floor((diff % 3600000) / 60000);
      setTimeLeft({ days, hours, minutes });
    };
    calc();
    const id = setInterval(calc, 60000);
    return () => clearInterval(id);
  }, []);

  return timeLeft;
}

export default function FinalCTA() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const { days, hours, minutes } = useCountdown();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const currentMonth = new Date().toLocaleDateString("ru-RU", { month: "long" });

  return (
    <section
      ref={ref}
      className="py-16 md:py-24 text-white"
      style={{ background: "#212629" }}
    >
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold mb-4">
            Получите первых клиентов через 48 часов
          </h2>
          <p className="text-gray-400 text-base md:text-lg mb-6">
            Оставьте заявку — мы подготовим персональный расчёт
          </p>

          {/* Бейдж предложения */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 bg-accent/10 border border-accent/20 text-accent font-semibold px-5 py-2.5 rounded-full text-sm mb-6"
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M9 1L11.5 6L17 6.8L13 10.6L14 16L9 13.3L4 16L5 10.6L1 6.8L6.5 6L9 1Z" fill="#67E452" />
            </svg>
            Первые 50 лидов бесплатно при подключении в {currentMonth}
          </motion.div>

          {/* Таймер */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex items-center justify-center gap-3 mb-10"
          >
            <span className="text-gray-400 text-sm">До конца акции:</span>
            {[
              { val: days, label: "дн" },
              { val: hours, label: "ч" },
              { val: minutes, label: "мин" },
            ].map((t, i) => (
              <div key={i} className="flex items-center gap-1">
                <span className="bg-white/10 text-white font-bold text-lg md:text-xl px-3 py-1.5 rounded-btn min-w-[48px] text-center">
                  {t.val}
                </span>
                <span className="text-gray-500 text-xs">{t.label}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* Квиз или «спасибо» */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {formSubmitted ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-6">
                <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                  <path d="M8 16L14 22L24 10" stroke="#67E452" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3">Спасибо!</h3>
              <p className="text-gray-400 mb-6">Мы свяжемся с вами в течение 15 минут</p>
              <a
                href={PHONE_HREF}
                onClick={() => reachGoal(GOALS.PHONE_CLICK)}
                className="text-white text-xl md:text-2xl font-bold hover:text-accent transition-colors"
              >
                {PHONE}
              </a>
            </div>
          ) : (
            <QuizForm darkBg onSubmitted={() => setFormSubmitted(true)} />
          )}
        </motion.div>

        {/* Телефон */}
        {!formSubmitted && (
          <p className="text-center mt-8 text-gray-400">
            или позвоните:{" "}
            <a
              href={PHONE_HREF}
              onClick={() => reachGoal(GOALS.PHONE_CLICK)}
              className="text-white text-lg md:text-xl font-bold hover:text-accent transition-colors"
            >
              {PHONE}
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
