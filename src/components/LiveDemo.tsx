"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M16 6C10.48 6 6 10.48 6 16C6 21.52 10.48 26 16 26C21.52 26 26 21.52 26 16"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="16" cy="16" r="3" fill="#67E452" />
        <path
          d="M22 6V12H28"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M26 6L22 12"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "Человек ищет вашу услугу",
    desc: "Потенциальный клиент заходит на сайты ваших конкурентов и изучает предложения",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <circle
          cx="16"
          cy="16"
          r="4"
          stroke="#67E452"
          strokeWidth="2.5"
        />
        <circle
          cx="16"
          cy="16"
          r="9"
          stroke="#67E452"
          strokeWidth="2"
          strokeDasharray="4 3"
        />
        <circle
          cx="16"
          cy="16"
          r="13"
          stroke="#67E452"
          strokeWidth="1.5"
          strokeDasharray="3 4"
          opacity="0.5"
        />
        <circle cx="16" cy="16" r="2" fill="#67E452" />
      </svg>
    ),
    title: "Наша система фиксирует интерес",
    desc: "Технология определяет контактные данные заинтересованного посетителя",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <rect
          x="9"
          y="4"
          width="14"
          height="24"
          rx="3"
          stroke="#67E452"
          strokeWidth="2.5"
        />
        <circle cx="16" cy="24" r="1.5" fill="#67E452" />
        <path
          d="M13 12H19M13 15H17"
          stroke="#67E452"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M24 9L27 9M24 13L26 13"
          stroke="#67E452"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    ),
    title: "ИИ-робот делает первый звонок",
    desc: "Робот звонит по вашему скрипту, неотличим от живого менеджера",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M6 8H26V24H6V8Z"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <path
          d="M6 14H26"
          stroke="#67E452"
          strokeWidth="2"
        />
        <path
          d="M16 14V24"
          stroke="#67E452"
          strokeWidth="2"
        />
        <path
          d="M10 19L13 22L22 11"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Фильтруем и передаём горячих",
    desc: "Только квалифицированные лиды, подтвердившие интерес, попадают к вам",
  },
  {
    icon: (
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path
          d="M7 16C7 16 9 12 12 12C14 12 14 16 16 16C18 16 18 12 20 12C23 12 25 16 25 16"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M7 16C7 16 9 20 12 20C14 20 14 16 16 16"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M16 16C18 16 18 20 20 20C23 20 25 16 25 16"
          stroke="#67E452"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    title: "Вы закрываете сделку",
    desc: "Получаете горячего клиента, который уже заинтересован в вашем продукте",
  },
];

function StepCard({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="flex flex-col items-center text-center relative"
    >
      {/* Номер шага */}
      <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mb-4 relative z-10">
        {step.icon}
      </div>
      <span className="absolute -top-1 -right-1 md:top-0 md:-right-2 w-6 h-6 rounded-full bg-accent text-dark text-xs font-bold flex items-center justify-center z-20">
        {index + 1}
      </span>
      <h3 className="font-bold text-dark text-base md:text-lg mb-2">
        {step.title}
      </h3>
      <p className="text-secondary text-sm leading-relaxed max-w-[200px]">
        {step.desc}
      </p>
    </motion.div>
  );
}

export default function LiveDemo() {
  const containerRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const lineInView = useInView(lineRef, { once: true, margin: "-100px" });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end center"],
  });

  const lineWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14 md:mb-20"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Как мы находим ваших клиентов
          </h2>
          <p className="text-secondary text-base md:text-lg max-w-2xl mx-auto">
            Весь процесс от поиска до сделки — за 5 простых шагов
          </p>
        </motion.div>

        {/* Десктоп — горизонтальный таймлайн */}
        <div className="hidden md:block" ref={lineRef}>
          <div className="relative">
            {/* Линия-коннектор */}
            <div className="absolute top-7 left-[10%] right-[10%] h-[3px] bg-gray-200 rounded-full">
              <motion.div
                className="h-full rounded-full"
                style={{
                  width: lineInView ? lineWidth : "0%",
                  background:
                    "linear-gradient(90deg, #67E452 0%, #34D399 100%)",
                }}
              />
            </div>

            {/* Шаги */}
            <div className="grid grid-cols-5 gap-6 relative z-10">
              {steps.map((step, i) => (
                <StepCard key={i} step={step} index={i} />
              ))}
            </div>
          </div>
        </div>

        {/* Мобайл — вертикальный таймлайн */}
        <div className="md:hidden relative">
          {/* Вертикальная линия */}
          <div className="absolute left-7 top-0 bottom-0 w-[3px] bg-gray-200 rounded-full">
            <motion.div
              className="w-full rounded-full"
              style={{
                height: lineInView ? lineHeight : "0%",
                background:
                  "linear-gradient(180deg, #67E452 0%, #34D399 100%)",
              }}
            />
          </div>

          <div className="flex flex-col gap-10 relative z-10">
            {steps.map((step, i) => {
              return (
                <MobileStep key={i} step={step} index={i} />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function MobileStep({
  step,
  index,
}: {
  step: (typeof steps)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -30 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex gap-5 items-start pl-2"
    >
      <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center shrink-0 relative">
        <span className="text-accent font-bold text-sm">{index + 1}</span>
      </div>
      <div>
        <h3 className="font-bold text-dark text-base mb-1">{step.title}</h3>
        <p className="text-secondary text-sm leading-relaxed">{step.desc}</p>
      </div>
    </motion.div>
  );
}
