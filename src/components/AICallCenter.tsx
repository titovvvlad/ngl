"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const features = [
  "Звонит в течение 5 минут после получения контакта",
  "До 4 попыток дозвона в разное время",
  "Запись каждого разговора",
  "Передаёт горячих лидов в вашу CRM",
];

export default function AICallCenter() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      ref={sectionRef}
      className="py-16 md:py-24 text-white"
      style={{ background: "linear-gradient(135deg, #212629 0%, #1a1d20 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-[55%_45%] gap-12 lg:gap-16 items-center">
          {/* Левая колонка — текст */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold mb-4">
              ИИ-робот обзвонит за вас
            </h2>
            <p className="text-gray-400 text-base md:text-lg mb-8 max-w-xl">
              Не просто контакты — готовые клиенты
            </p>

            <p className="text-gray-300 leading-relaxed mb-8 max-w-xl">
              Наш ИИ-робот неотличим от живого менеджера. Он звонит по вашему
              скрипту, отвечает на вопросы, обрабатывает возражения и
              квалифицирует лид. Вы получаете только горячих клиентов, которые
              подтвердили интерес.
            </p>

            <div className="flex flex-col gap-4 mb-8">
              {features.map((feat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.1 }}
                  className="flex items-start gap-3"
                >
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 22 22"
                    fill="none"
                    className="shrink-0 mt-0.5"
                  >
                    <circle cx="11" cy="11" r="10" fill="rgba(103,228,82,0.15)" />
                    <path
                      d="M7 11L10 14L15 8"
                      stroke="#67E452"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  <span className="text-gray-200 text-sm md:text-base">
                    {feat}
                  </span>
                </motion.div>
              ))}
            </div>

            <button className="border-2 border-white/30 text-white font-semibold px-8 py-3 rounded-btn hover:border-accent hover:text-accent transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent">
              Послушать пример звонка
            </button>
          </motion.div>

          {/* Правая колонка — визуал телефона */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative w-[260px] md:w-[280px]">
              {/* Пульсирующие круги */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={false}
              >
                {[1, 2, 3].map((ring) => (
                  <motion.div
                    key={ring}
                    className="absolute rounded-full border border-accent/20"
                    style={{
                      width: `${140 + ring * 60}px`,
                      height: `${140 + ring * 60}px`,
                    }}
                    animate={{
                      scale: [1, 1.1, 1],
                      opacity: [0.3, 0.1, 0.3],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      delay: ring * 0.4,
                      ease: "easeInOut" as const,
                    }}
                  />
                ))}
              </motion.div>

              {/* Корпус телефона */}
              <div className="relative z-10 bg-[#1a1d20] border-2 border-white/10 rounded-[36px] p-3 shadow-[0_0_60px_rgba(103,228,82,0.1)]">
                {/* Нотч */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#1a1d20] rounded-b-2xl z-20" />

                {/* Экран */}
                <div className="bg-gradient-to-b from-[#212629] to-[#181b1e] rounded-[28px] overflow-hidden">
                  {/* Статус-бар */}
                  <div className="flex justify-between items-center px-6 pt-8 pb-2 text-[10px] text-gray-500">
                    <span>9:41</span>
                    <div className="flex gap-1 items-center">
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                        <rect x="0" y="6" width="2.5" height="4" rx="0.5" fill="#6B7280" />
                        <rect x="3.5" y="4" width="2.5" height="6" rx="0.5" fill="#6B7280" />
                        <rect x="7" y="2" width="2.5" height="8" rx="0.5" fill="#6B7280" />
                        <rect x="10.5" y="0" width="2.5" height="10" rx="0.5" fill="#67E452" />
                      </svg>
                      <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                        <rect x="0.5" y="0.5" width="17" height="9" rx="2" stroke="#6B7280" />
                        <rect x="18" y="3" width="2" height="4" rx="1" fill="#6B7280" />
                        <rect x="2" y="2" width="12" height="6" rx="1" fill="#67E452" />
                      </svg>
                    </div>
                  </div>

                  {/* Содержимое звонка */}
                  <div className="flex flex-col items-center py-10 px-6">
                    {/* Аватар */}
                    <motion.div
                      className="w-20 h-20 rounded-full bg-accent/10 border-2 border-accent/30 flex items-center justify-center mb-4"
                      animate={{ scale: [1, 1.05, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut" as const,
                      }}
                    >
                      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
                        <circle cx="18" cy="14" r="6" stroke="#67E452" strokeWidth="2" />
                        <path d="M8 32C8 26.48 12.48 22 18 22C23.52 22 28 26.48 28 32" stroke="#67E452" strokeWidth="2" strokeLinecap="round" />
                      </svg>
                    </motion.div>

                    <p className="text-gray-500 text-xs mb-1">Входящий</p>
                    <p className="text-white font-bold text-lg mb-1">
                      Алексей И.
                    </p>

                    {/* Таймер */}
                    <motion.p
                      className="text-accent text-sm font-medium mb-8"
                      animate={{ opacity: [1, 0.5, 1] }}
                      transition={{
                        duration: 1.5,
                        repeat: Infinity,
                        ease: "easeInOut" as const,
                      }}
                    >
                      Звонит...
                    </motion.p>

                    {/* Кнопки управления */}
                    <div className="flex items-center gap-8">
                      <button className="w-14 h-14 rounded-full bg-error/20 flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M3.77 11.12C5.02 8.1 7.27 5.63 10.1 4.18L12.37 6.45C12.64 6.72 13.03 6.82 13.37 6.7C14.49 6.31 15.7 6.1 16.95 6.1C17.52 6.1 18 6.58 18 7.15V10.95C18 11.52 17.52 12 16.95 12C13.23 12 9.8 13.34 7.12 15.55" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                      <motion.button
                        className="w-16 h-16 rounded-full bg-accent flex items-center justify-center shadow-[0_0_30px_rgba(103,228,82,0.4)]"
                        animate={{ scale: [1, 1.08, 1] }}
                        transition={{
                          duration: 1.2,
                          repeat: Infinity,
                          ease: "easeInOut" as const,
                        }}
                      >
                        <svg width="28" height="28" viewBox="0 0 24 24" fill="none">
                          <path
                            d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"
                            fill="#212629"
                          />
                        </svg>
                      </motion.button>
                      <button className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                          <path d="M12 1C8.68 1 6 3.68 6 7V12C6 15.32 8.68 18 12 18C15.32 18 18 15.32 18 12V7C18 3.68 15.32 1 12 1Z" stroke="#6B7280" strokeWidth="2" />
                          <path d="M3 11V12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12V11" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
                          <path d="M12 21V23" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                  </div>

                  {/* Home indicator */}
                  <div className="flex justify-center pb-3 pt-2">
                    <div className="w-28 h-1 bg-white/20 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
