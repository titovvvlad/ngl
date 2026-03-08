"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useInView } from "framer-motion";
import { getNicheFromURL, type NicheKey } from "@/lib/niche";

interface CaseData {
  nicheKey: NicheKey;
  niche: string;
  location: string;
  period: string;
  before: { cpl: number; leads: number };
  after: { cpl: number; leads: number };
  funnel: { visitors: number; contacts: number; calls: number; deals: number } | null;
  resultLeads: string;
  resultCost: string;
}

const cases: CaseData[] = [
  {
    nicheKey: "auto",
    niche: "Автодилер",
    location: "Москва",
    period: "3 недели",
    before: { cpl: 2800, leads: 35 },
    after: { cpl: 420, leads: 187 },
    funnel: { visitors: 10000, contacts: 187, calls: 43, deals: 12 },
    resultLeads: "+435%",
    resultCost: "−85%",
  },
  {
    nicheKey: "med",
    niche: "Стоматология",
    location: "Санкт-Петербург",
    period: "2 недели",
    before: { cpl: 1200, leads: 80 },
    after: { cpl: 280, leads: 340 },
    funnel: null,
    resultLeads: "+325%",
    resultCost: "−77%",
  },
  {
    nicheKey: "edu",
    niche: "Онлайн-школа английского",
    location: "РФ",
    period: "1 месяц",
    before: { cpl: 900, leads: 150 },
    after: { cpl: 200, leads: 680 },
    funnel: null,
    resultLeads: "+353%",
    resultCost: "−78%",
  },
  {
    nicheKey: "realty",
    niche: "Агентство недвижимости",
    location: "Краснодар",
    period: "3 недели",
    before: { cpl: 3500, leads: 25 },
    after: { cpl: 150, leads: 520 },
    funnel: null,
    resultLeads: "+1980%",
    resultCost: "−96%",
  },
];

function sortCasesByNiche(items: CaseData[], nicheKey: NicheKey): CaseData[] {
  if (nicheKey === "default") return items;
  const idx = items.findIndex((c) => c.nicheKey === nicheKey);
  if (idx <= 0) return items;
  const sorted = [...items];
  const [match] = sorted.splice(idx, 1);
  sorted.unshift(match);
  return sorted;
}

export default function CaseStudy() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });
  const scrollRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [sorted, setSorted] = useState(cases);

  useEffect(() => {
    const n = getNicheFromURL();
    setSorted(sortCasesByNiche(cases, n));
  }, []);

  const scrollToSlide = useCallback((idx: number) => {
    const el = scrollRef.current;
    if (!el) return;
    const card = el.children[idx] as HTMLElement | undefined;
    if (!card) return;
    el.scrollTo({ left: card.offsetLeft - 16, behavior: "smooth" });
    setActive(idx);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    const onScroll = () => {
      const { scrollLeft } = el;
      const children = Array.from(el.children) as HTMLElement[];
      let closest = 0;
      let minDiff = Infinity;
      children.forEach((child, i) => {
        const diff = Math.abs(child.offsetLeft - 16 - scrollLeft);
        if (diff < minDiff) {
          minDiff = diff;
          closest = i;
        }
      });
      setActive(closest);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section id="cases" className="py-16 md:py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Реальные результаты наших клиентов
          </h2>
          <p className="text-secondary text-base md:text-lg">
            Кейсы из разных отраслей
          </p>
        </motion.div>
      </div>

      {/* Карусель */}
      <div className="relative max-w-7xl mx-auto">
        {/* Стрелки (десктоп) */}
        <button
          onClick={() => scrollToSlide(Math.max(0, active - 1))}
          className="hidden lg:flex absolute left-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] items-center justify-center hover:bg-accent/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Предыдущий кейс"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M12 4L6 10L12 16" stroke="#212629" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <button
          onClick={() => scrollToSlide(Math.min(sorted.length - 1, active + 1))}
          className="hidden lg:flex absolute right-2 top-1/2 -translate-y-1/2 z-10 w-11 h-11 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.1)] items-center justify-center hover:bg-accent/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          aria-label="Следующий кейс"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M8 4L14 10L8 16" stroke="#212629" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth px-4 sm:px-6 lg:px-8 pb-4 no-scrollbar"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {sorted.map((c, i) => (
            <CaseCard key={c.nicheKey} data={c} index={i} />
          ))}
        </div>

        {/* Точки */}
        <div className="flex justify-center gap-2 mt-6">
          {sorted.map((_, i) => (
            <button
              key={i}
              onClick={() => scrollToSlide(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${
                active === i
                  ? "bg-accent w-7"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              aria-label={`Кейс ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Case Card ---------- */

function CaseCard({ data, index }: { data: CaseData; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="flex-shrink-0 w-[85vw] sm:w-[400px] lg:w-[calc(50%-12px)] snap-start bg-white rounded-card border border-gray-100 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300 p-6 md:p-8 relative overflow-hidden"
    >
      {/* Градиентная рамка сверху */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent to-emerald-400" />

      {/* Шапка */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="font-bold text-dark text-lg">{data.niche}</h3>
          <p className="text-secondary text-sm">
            {data.location} · {data.period}
          </p>
        </div>
        <div className="flex gap-2">
          <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">
            {data.resultLeads} лидов
          </span>
          <span className="bg-accent/10 text-accent text-xs font-bold px-3 py-1 rounded-full">
            {data.resultCost} стоимость
          </span>
        </div>
      </div>

      {/* До / После */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-red-50 rounded-btn p-4">
          <p className="text-xs text-secondary mb-2 uppercase tracking-wider font-medium">
            До
          </p>
          <p className="text-error font-bold text-xl mb-1">
            {data.before.cpl.toLocaleString("ru-RU")} ₽
          </p>
          <p className="text-secondary text-xs">стоимость лида</p>
          <p className="text-dark font-semibold text-lg mt-2">
            {data.before.leads}
          </p>
          <p className="text-secondary text-xs">лидов/мес</p>
        </div>
        <div className="bg-accent/5 rounded-btn p-4">
          <p className="text-xs text-secondary mb-2 uppercase tracking-wider font-medium">
            После
          </p>
          <p className="text-accent font-bold text-xl mb-1">
            {data.after.cpl.toLocaleString("ru-RU")} ₽
          </p>
          <p className="text-secondary text-xs">стоимость лида</p>
          <p className="text-dark font-semibold text-lg mt-2">
            {data.after.leads}
          </p>
          <p className="text-secondary text-xs">лидов/мес</p>
        </div>
      </div>

      {/* Воронка (если есть) */}
      {data.funnel && (
        <div className="bg-card rounded-btn p-4">
          <p className="text-xs text-secondary uppercase tracking-wider font-medium mb-3">
            Воронка
          </p>
          <div className="flex items-center justify-between text-center gap-1">
            {[
              { val: data.funnel.visitors.toLocaleString("ru-RU"), lbl: "посетители" },
              { val: data.funnel.contacts, lbl: "контакты" },
              { val: data.funnel.calls, lbl: "звонки ИИ" },
              { val: data.funnel.deals, lbl: "сделки" },
            ].map((item, idx, arr) => (
              <div key={idx} className="flex items-center gap-1 flex-1">
                <div className="flex-1">
                  <p className="text-dark font-bold text-sm md:text-base">
                    {item.val}
                  </p>
                  <p className="text-secondary text-[10px] md:text-xs">
                    {item.lbl}
                  </p>
                </div>
                {idx < arr.length - 1 && (
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    className="text-accent shrink-0"
                  >
                    <path
                      d="M6 3L11 8L6 13"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </motion.div>
  );
}
