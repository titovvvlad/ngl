"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

const counters = [
  { value: 400, suffix: "+", label: "проектов реализовано" },
  { value: 3, suffix: " года", label: "на рынке" },
  { value: 2, suffix: "–5×", label: "дешевле контекста" },
  { value: 89, suffix: "%", label: "клиентов довольны" },
];

const integrations = [
  "AmoCRM",
  "Bitrix24",
  "Make",
  "Albato",
  "Telegram",
  "Google Sheets",
  "API",
];

const legalItems = [
  "Работаем в соответствии с 152-ФЗ о персональных данных",
  "Договор + NDA + полная отчётность",
  "Все данные обрабатываются на серверах в РФ",
];

export default function TrustSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <section ref={ref} className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Счётчики */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16 md:mb-20">
          {counters.map((c, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center"
            >
              <p className="text-accent text-4xl md:text-5xl font-bold mb-2">
                {inView ? (
                  <CountUp end={c.value} duration={2.5} suffix={c.suffix} />
                ) : (
                  <span>0{c.suffix}</span>
                )}
              </p>
              <p className="text-secondary text-sm md:text-base">{c.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Marquee интеграции */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-16 md:mb-20 overflow-hidden"
        >
          <p className="text-center text-secondary text-sm mb-6 font-medium uppercase tracking-wider">
            Интеграции
          </p>
          <div className="relative">
            <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-card to-transparent z-10" />
            <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-card to-transparent z-10" />
            <div className="flex animate-marquee whitespace-nowrap">
              {[...integrations, ...integrations, ...integrations].map(
                (name, i) => (
                  <span
                    key={i}
                    className="mx-8 text-secondary/50 hover:text-accent text-lg md:text-xl font-semibold transition-colors duration-300 cursor-default select-none"
                  >
                    {name}
                  </span>
                )
              )}
            </div>
          </div>
        </motion.div>

        {/* Легальность */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="bg-white rounded-card p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] flex flex-col md:flex-row items-start md:items-center gap-6"
        >
          <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
              <path
                d="M14 3L4 7V13C4 19.63 8.28 25.79 14 27C19.72 25.79 24 19.63 24 13V7L14 3Z"
                stroke="#67E452"
                strokeWidth="2.5"
                strokeLinejoin="round"
              />
              <path
                d="M10 14L13 17L18 11"
                stroke="#67E452"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div className="flex flex-col gap-2">
            {legalItems.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="shrink-0 text-accent"
                >
                  <path
                    d="M3 8L7 12L13 4"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-dark text-sm md:text-base">{item}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.333%);
          }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
    </section>
  );
}
