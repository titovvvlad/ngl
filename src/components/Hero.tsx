"use client";

import { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import CountUp from "react-countup";
import { reachGoal, GOALS } from "@/lib/goals";
import { getNicheFromURL, NICHE_MAP } from "@/lib/niche";

const floatY = (d: number) => ({
  y: [0, -10, 0, 10, 0],
  transition: {
    duration: d,
    repeat: Infinity,
    ease: "easeInOut" as const,
  },
});

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0, 0, 0.2, 1] as const },
  },
};

export default function Hero() {
  const [slots, setSlots] = useState(5);
  const [niche, setNiche] = useState(NICHE_MAP["default"]);
  const counterRef = useRef(false);

  useEffect(() => {
    const n = getNicheFromURL();
    setNiche(NICHE_MAP[n]);

    const stored = sessionStorage.getItem("hero_slots");
    if (stored) {
      setSlots(Number(stored));
    } else {
      const random = Math.floor(Math.random() * 5) + 3; // 3-7
      setSlots(random);
      sessionStorage.setItem("hero_slots", String(random));
    }
  }, []);

  const scrollTo = (id: string) => {
    reachGoal(GOALS.CTA_CLICK);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-14 md:pt-[72px]">
      {/* Декоративный фон */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Сетка */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(0,0,0,.15) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,.15) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        {/* Размытый круг */}
        <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-accent/20 rounded-full blur-[120px]" />
        {/* Плавающие точки */}
        {[
          { left: "10%", top: "20%", delay: 0 },
          { left: "25%", top: "70%", delay: 1.2 },
          { left: "75%", top: "15%", delay: 0.6 },
          { left: "85%", top: "60%", delay: 1.8 },
          { left: "50%", top: "85%", delay: 0.3 },
        ].map((dot, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-accent/30 rounded-full"
            style={{ left: dot.left, top: dot.top }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.3, 0.7, 0.3],
            }}
            transition={{
              duration: 3 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: dot.delay,
            }}
          />
        ))}
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 md:py-20">
        <div className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-16 items-center">
          {/* Левая колонка */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="flex flex-col gap-6"
          >
            {/* Бейдж */}
            <motion.div variants={fadeUp} className="flex">
              <span className="inline-flex items-center gap-2 bg-accent/10 text-dark text-sm font-medium px-4 py-2 rounded-full">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-accent" />
                </span>
                Новый канал привлечения клиентов
              </span>
            </motion.div>

            {/* Заголовок H1 */}
            <motion.h1
              variants={fadeUp}
              className="text-[32px] md:text-[44px] lg:text-[56px] font-bold leading-tight text-dark"
            >
              Получайте контакты клиентов, которые прямо сейчас ищут{" "}
              <span className="text-accent">{niche.genitive}</span>
            </motion.h1>

            {/* Подзаголовок */}
            <motion.p
              variants={fadeUp}
              className="text-secondary text-base md:text-lg max-w-xl"
            >
              Находим заинтересованных людей, обзваниваем ИИ-роботом и передаём
              вам горячих клиентов. В 2-5 раз дешевле контекстной рекламы.
            </motion.p>

            {/* Кнопки CTA */}
            <motion.div
              variants={fadeUp}
              className="flex flex-col sm:flex-row gap-3"
            >
              <button
                onClick={() => scrollTo("calculator")}
                className="bg-accent text-dark font-semibold px-8 py-3.5 rounded-btn hover:bg-accent/90 hover:shadow-[0_4px_24px_rgba(103,228,82,0.4)] transition-all duration-300 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Рассчитать стоимость лида
              </button>
              <button
                onClick={() => scrollTo("cases")}
                className="border-2 border-dark/20 text-dark font-semibold px-8 py-3.5 rounded-btn hover:border-accent hover:text-accent transition-all duration-300 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Смотреть кейсы
              </button>
            </motion.div>

            {/* Подпись под кнопками */}
            <motion.div
              variants={fadeUp}
              className="flex flex-wrap gap-4 text-secondary text-sm"
            >
              {["Бесплатно", "Без обязательств", "Ответ за 15 минут"].map(
                (t) => (
                  <span key={t} className="flex items-center gap-1.5">
                    <svg
                      width="16"
                      height="16"
                      viewBox="0 0 16 16"
                      fill="none"
                      className="text-accent shrink-0"
                    >
                      <path
                        d="M13.3 4.3L6.3 11.3L2.7 7.7"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {t}
                  </span>
                )
              )}
            </motion.div>

            {/* Таймер слотов */}
            <motion.div
              variants={fadeUp}
              className="flex items-center gap-2 bg-accent/10 border border-accent/20 rounded-btn px-4 py-2.5 text-sm max-w-max"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#67E452"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              <span className="text-dark">
                Осталось{" "}
                <strong className="text-accent">{slots}</strong>{" "}
                слотов на бесплатный аудит в марте
              </span>
            </motion.div>
          </motion.div>

          {/* Правая колонка — плавающие карточки */}
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="relative hidden md:flex justify-center items-center min-h-[420px]"
          >
            {/* Карточка 1 — главная */}
            <motion.div
              variants={fadeUp}
              animate={floatY(4)}
              className="absolute top-0 left-0 w-[280px] bg-white rounded-card shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-6"
            >
              <p className="text-secondary text-sm mb-1">Новые лиды сегодня</p>
              <div className="flex items-end gap-3 mb-3">
                <span className="text-accent text-5xl font-bold">
                  {counterRef.current ? (
                    "47"
                  ) : (
                    <CountUp
                      end={47}
                      duration={2.5}
                      onEnd={() => {
                        counterRef.current = true;
                      }}
                    />
                  )}
                </span>
              </div>
              {/* Мини-график */}
              <svg
                viewBox="0 0 200 50"
                className="w-full h-10 mb-2"
                fill="none"
              >
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#67E452" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#67E452" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <path
                  d="M0 40 Q25 35 50 30 T100 20 T150 15 T200 5"
                  stroke="#67E452"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <path
                  d="M0 40 Q25 35 50 30 T100 20 T150 15 T200 5 V50 H0 Z"
                  fill="url(#chartGrad)"
                />
              </svg>
              <span className="text-accent text-sm font-semibold">
                +12% к вчера
              </span>
            </motion.div>

            {/* Карточка 2 — конверсия */}
            <motion.div
              variants={fadeUp}
              animate={floatY(3.5)}
              className="absolute top-16 right-0 w-[200px] bg-white rounded-card shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-5"
            >
              <p className="text-secondary text-sm mb-1">Конверсия в сделку</p>
              <div className="flex items-center gap-2">
                <span className="text-accent text-3xl font-bold">
                  <CountUp end={23} duration={2} suffix="%" />
                </span>
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-accent"
                >
                  <path
                    d="M20 6L9 17L4 12"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </motion.div>

            {/* Карточка 3 — уведомление */}
            <motion.div
              variants={fadeUp}
              animate={floatY(5)}
              className="absolute bottom-10 left-8 w-[240px] bg-white rounded-card shadow-[0_8px_40px_rgba(0,0,0,0.08)] p-4"
            >
              <motion.div
                initial={{ x: 60, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 1.2, duration: 0.5 }}
                className="flex items-center gap-3"
              >
                <span className="relative flex h-3 w-3 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-accent" />
                </span>
                <div>
                  <p className="text-dark text-sm font-semibold">
                    Иванов Алексей
                  </p>
                  <p className="text-accent text-xs font-medium">
                    заинтересован
                  </p>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
