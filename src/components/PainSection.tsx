"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";

const cards = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path
          d="M14 6V22M14 22L8 16M14 22L20 16"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
    value: 70,
    suffix: "%",
    title: "посетителей уходят без следа",
    text: "Из 1000 посетителей вашего сайта 950 уходят навсегда. Вы платите за клик, но теряете клиента.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="16" r="5" stroke="#EF4444" strokeWidth="2.5" />
        <circle cx="18" cy="16" r="5" stroke="#EF4444" strokeWidth="2.5" />
        <path
          d="M10 11V8M18 11V8"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
      </svg>
    ),
    value: 43,
    prefix: "+",
    suffix: "%",
    title: "рост стоимости клика",
    text: "Средний CPC в Яндекс Директ вырос на 43% за последний год. Реклама дорожает каждый месяц.",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="10" r="4" stroke="#EF4444" strokeWidth="2.5" />
        <path
          d="M7 24C7 20.134 10.134 17 14 17C17.866 17 21 20.134 21 24"
          stroke="#EF4444"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        <circle cx="22" cy="8" r="3" stroke="#EF4444" strokeWidth="2" />
        <circle cx="6" cy="8" r="3" stroke="#EF4444" strokeWidth="2" />
      </svg>
    ),
    value: 83,
    suffix: "%",
    title: "конкурентов уже используют",
    text: "Ваши конкуренты получают контакты напрямую, пока вы платите за клики в Директе.",
  },
];

function PainCard({
  card,
  index,
}: {
  card: (typeof cards)[number];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="bg-white rounded-card p-6 md:p-8 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300 flex flex-col items-start"
    >
      <div className="w-14 h-14 rounded-full bg-error/10 flex items-center justify-center mb-5">
        {card.icon}
      </div>
      <div className="text-error text-[48px] font-bold leading-none mb-3">
        {inView ? (
          <CountUp
            end={card.value}
            duration={2}
            prefix={card.prefix ?? ""}
            suffix={card.suffix ?? ""}
          />
        ) : (
          <span>
            {card.prefix ?? ""}0{card.suffix ?? ""}
          </span>
        )}
      </div>
      <h3 className="text-dark font-bold text-lg mb-2">{card.title}</h3>
      <p className="text-secondary text-sm leading-relaxed">{card.text}</p>
    </motion.div>
  );
}

export default function PainSection({ bgCard = false }: { bgCard?: boolean }) {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section className={bgCard ? "py-16 md:py-24 bg-card" : "py-16 md:py-24 bg-white"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Вы теряете 300 000 ₽ каждый месяц
          </h2>
          <p className="text-secondary text-base md:text-lg max-w-2xl mx-auto">
            Пока вы платите за клики, ваши конкуренты получают клиентов напрямую
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
          {cards.map((card, i) => (
            <PainCard key={i} card={card} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
