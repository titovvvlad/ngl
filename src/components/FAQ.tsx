"use client";

import { useState, useRef } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

interface FAQItem {
  question: string;
  answer: string;
}

const allQuestions: FAQItem[] = [
  {
    question: "Это законно?",
    answer:
      "Да, полностью. Мы работаем в рамках 152-ФЗ. Заключаем договор с NDA. Все процессы соответствуют законодательству РФ.",
  },
  {
    question: "Как быстро начну получать лидов?",
    answer:
      "Запуск за 48 часов. Первые контакты — через 3–5 дней. Полный поток — через 2–3 недели.",
  },
  {
    question: "Сколько это стоит?",
    answer:
      "Средний CPL: от 150 до 450 ₽ в зависимости от ниши. Это в 2–5 раз дешевле контекстной рекламы. Первый расчёт — бесплатно.",
  },
  {
    question: "Что если лиды некачественные?",
    answer:
      "Каждый контакт проходит проверку. ИИ-робот квалифицирует каждого лида. Невалидные заменяем бесплатно.",
  },
  {
    question: "Чем вы отличаетесь от сервисов типа ai-up.ru?",
    answer:
      "Сервисы дают инструмент — разбирайся сам. Мы делаем ВСЁ под ключ: настройка, обзвон, передача горячих лидов. Вам не нужно ничего делать.",
  },
  {
    question: "С какими CRM вы интегрируетесь?",
    answer:
      "AmoCRM, Bitrix24, через API, Make, Albato, Telegram, email, Google Sheets — подключим любую систему.",
  },
];

function AccordionItem({
  item,
  isOpen,
  onToggle,
  index,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border-b border-gray-200 last:border-0"
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between py-5 md:py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
      >
        <span className="text-dark font-semibold text-base md:text-lg pr-4">
          {item.question}
        </span>
        <motion.span
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="shrink-0 text-secondary group-hover:text-accent transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path
              d="M5 7.5L10 12.5L15 7.5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" as const }}
            className="overflow-hidden"
          >
            <p className="text-secondary text-sm md:text-base leading-relaxed pb-5 md:pb-6">
              {item.answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

export default function FAQ({ short = false }: { short?: boolean }) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });
  const questions = short ? allQuestions.slice(0, 4) : allQuestions;

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Отвечаем на главные вопросы
          </h2>
        </motion.div>

        <div className="bg-white rounded-card shadow-[0_4px_24px_rgba(0,0,0,0.06)] px-6 md:px-8">
          {questions.map((q, i) => (
            <AccordionItem
              key={i}
              item={q}
              index={i}
              isOpen={openIdx === i}
              onToggle={() => setOpenIdx(openIdx === i ? null : i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
