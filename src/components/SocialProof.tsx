"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

const messages = [
  "Компания из Москвы подключилась 5 минут назад",
  "Автодилер из Краснодара получил расчёт",
  "Клиника в СПб запустила сбор лидов",
  "Интернет-магазин из Казани оставил заявку",
  "Застройщик из Новосибирска подключился",
  "Онлайн-школа из Екатеринбурга получила первых лидов",
  "Финансовая компания из Ростова запустила обзвон",
  "Стоматология из Самары получила 47 лидов",
  "Агентство недвижимости из Сочи подключилось",
  "Автосалон из Воронежа получил расчёт",
];

export default function SocialProof() {
  const [current, setCurrent] = useState(-1);
  const [visible, setVisible] = useState(false);

  const showNext = useCallback(() => {
    setCurrent((prev) => {
      const next = (prev + 1) % messages.length;
      return next;
    });
    setVisible(true);

    setTimeout(() => {
      setVisible(false);
    }, 4000);
  }, []);

  useEffect(() => {
    // Первое появление через 10 секунд
    const firstTimeout = setTimeout(() => {
      showNext();
    }, 10000);

    return () => clearTimeout(firstTimeout);
  }, [showNext]);

  useEffect(() => {
    if (current < 0) return;
    // Следующее через 15–30 секунд после скрытия
    const delay = 15000 + Math.random() * 15000;
    const timer = setTimeout(() => {
      showNext();
    }, delay + 4000); // 4s visible + random delay

    return () => clearTimeout(timer);
  }, [current, showNext]);

  const msg = current >= 0 ? messages[current] : "";

  return (
    <div className="fixed bottom-4 left-4 z-[9990] max-w-xs">
      <AnimatePresence>
        {visible && msg && (
          <motion.div
            initial={{ y: 20, opacity: 0, scale: 0.95 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 20, opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="bg-white rounded-card shadow-[0_8px_30px_rgba(0,0,0,0.12)] p-4 flex items-start gap-3"
          >
            <span className="relative flex h-2.5 w-2.5 mt-1 shrink-0">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
            </span>
            <p className="text-dark text-sm leading-snug">{msg}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
