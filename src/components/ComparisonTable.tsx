"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const checkIcon = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="inline-block">
    <path d="M5 10L9 14L15 6" stroke="#67E452" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const crossIcon = (
  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="inline-block">
    <path d="M6 6L14 14M14 6L6 14" stroke="#EF4444" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

interface RowData {
  param: string;
  yandex: string;
  cold: string;
  services: string;
  ngl: string;
  nglBest?: boolean;
}

const rows: RowData[] = [
  {
    param: "Стоимость лида",
    yandex: "800 – 3 000 ₽",
    cold: "200 – 500 ₽",
    services: "300 – 600 ₽",
    ngl: "150 – 450 ₽",
    nglBest: true,
  },
  {
    param: "Качество лидов",
    yandex: "Высокое",
    cold: "Низкое",
    services: "Среднее",
    ngl: "Высокое",
    nglBest: true,
  },
  {
    param: "Время запуска",
    yandex: "3 – 7 дней",
    cold: "1 – 2 дня",
    services: "1 – 2 недели",
    ngl: "48 часов",
    nglBest: true,
  },
  {
    param: "Конверсия в сделку",
    yandex: "5 – 15%",
    cold: "1 – 3%",
    services: "3 – 8%",
    ngl: "10 – 25%",
    nglBest: true,
  },
  {
    param: "Обзвон",
    yandex: "Ваша задача",
    cold: "Ваша задача",
    services: "Ваша задача",
    ngl: "ИИ-робот",
    nglBest: true,
  },
  {
    param: "Масштаб",
    yandex: "Ограничен бюджетом",
    cold: "Выгорание базы",
    services: "Ограничен",
    ngl: "До 10 000/мес",
    nglBest: true,
  },
  {
    param: "Трудозатраты",
    yandex: "Высокие",
    cold: "Высокие",
    services: "Средние",
    ngl: "Минимальные",
    nglBest: true,
  },
];

function CellQuality({ text }: { text: string }) {
  if (text === "Высокое" || text === "ИИ-робот" || text === "Минимальные")
    return <span className="flex items-center gap-1">{checkIcon} {text}</span>;
  if (text === "Низкое" || text === "Выгорание базы")
    return <span className="flex items-center gap-1">{crossIcon} {text}</span>;
  return <span>{text}</span>;
}

function TableRow({ row, index }: { row: RowData; index: number }) {
  const ref = useRef<HTMLTableRowElement>(null);
  const inView = useInView(ref, { once: true, margin: "-30px" });

  return (
    <motion.tr
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="border-b border-gray-100 last:border-0"
    >
      <td className="py-4 px-4 font-semibold text-dark text-sm whitespace-nowrap">
        {row.param}
      </td>
      <td className="py-4 px-4 text-sm text-secondary">
        <CellQuality text={row.yandex} />
      </td>
      <td className="py-4 px-4 text-sm text-secondary">
        <CellQuality text={row.cold} />
      </td>
      <td className="py-4 px-4 text-sm text-secondary">
        <CellQuality text={row.services} />
      </td>
      <td className="py-4 px-4 text-sm font-semibold text-dark bg-accent/10">
        <CellQuality text={row.ngl} />
      </td>
    </motion.tr>
  );
}

export default function ComparisonTable() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });

  return (
    <section className="py-16 md:py-24 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Сравните и выберите лучший канал
          </h2>
          <p className="text-secondary text-base md:text-lg max-w-2xl mx-auto">
            Честное сравнение способов привлечения клиентов
          </p>
        </motion.div>

        <div className="overflow-x-auto -mx-4 px-4 pb-2">
          <table className="w-full min-w-[700px] bg-white rounded-card shadow-[0_4px_24px_rgba(0,0,0,0.06)] overflow-hidden">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="py-4 px-4 text-left text-xs uppercase tracking-wider text-secondary font-medium">
                  Параметр
                </th>
                <th className="py-4 px-4 text-left text-xs uppercase tracking-wider text-secondary font-medium">
                  Яндекс Директ
                </th>
                <th className="py-4 px-4 text-left text-xs uppercase tracking-wider text-secondary font-medium">
                  Холодные базы
                </th>
                <th className="py-4 px-4 text-left text-xs uppercase tracking-wider text-secondary font-medium">
                  Сервисы (сами)
                </th>
                <th className="py-4 px-4 text-left text-xs uppercase tracking-wider font-bold text-accent bg-accent/10">
                  <span className="flex items-center gap-1.5">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <rect width="16" height="16" rx="4" fill="#67E452" />
                      <path d="M4 11L7 5L9 9L12 4" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    NetGrowthLab
                  </span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <TableRow key={i} row={row} index={i} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
