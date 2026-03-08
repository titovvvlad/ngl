"use client";

import { useState, useRef, useCallback, useMemo } from "react";
import { motion, useInView } from "framer-motion";
import CountUp from "react-countup";
import { reachGoal, GOALS } from "@/lib/goals";
import { AVG_CPL, DEFAULT_CHECK } from "@/lib/constants";

const niches = [
  { value: "ecom", label: "Ecommerce" },
  { value: "auto", label: "Автодилеры" },
  { value: "med", label: "Медицина" },
  { value: "edu", label: "Образование" },
  { value: "realty", label: "Недвижимость" },
  { value: "finance", label: "Финансы" },
];

function formatNum(n: number): string {
  return n.toLocaleString("ru-RU");
}

export default function ROICalculator() {
  const [niche, setNiche] = useState("ecom");
  const [budget, setBudget] = useState(300000);
  const [avgCheck, setAvgCheck] = useState(DEFAULT_CHECK["ecom"]);
  const [conversion, setConversion] = useState(3);
  const firedCalc = useRef(false);

  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const fireGoal = useCallback(() => {
    if (!firedCalc.current) {
      firedCalc.current = true;
      reachGoal(GOALS.CALCULATOR_USE);
    }
  }, []);

  const handleNicheChange = (val: string) => {
    setNiche(val);
    setAvgCheck(DEFAULT_CHECK[val] ?? 5000);
    fireGoal();
  };

  const cpl = AVG_CPL[niche] ?? 200;
  const results = useMemo(() => {
    const leads = Math.round(budget / cpl);
    const costPerLead = cpl;
    const saving = budget - leads * cpl;
    const convRate = conversion / 100;
    const revenue = leads * avgCheck * convRate;
    const investment = leads * cpl;
    const roi = investment > 0 ? Math.round(((revenue / investment) - 1) * 100) : 0;
    return { leads, costPerLead, saving: Math.abs(saving), roi };
  }, [budget, cpl, avgCheck, conversion]);

  const scrollToQuiz = () => {
    reachGoal(GOALS.CTA_CLICK);
    const el = document.getElementById("quiz");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="calculator"
      ref={sectionRef}
      className="py-16 md:py-24 text-white"
      style={{ background: "linear-gradient(135deg, #212629 0%, #1a1d20 100%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold mb-4">
            Рассчитайте вашу экономию за 30 секунд
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto">
            Двигайте ползунки и смотрите, как меняется ваша выгода
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid lg:grid-cols-[55%_45%] gap-10 lg:gap-14"
        >
          {/* Левая — ввод */}
          <div className="flex flex-col gap-8">
            {/* Ниша */}
            <div>
              <label className="block text-sm text-gray-400 mb-2 font-medium">
                Ваша ниша
              </label>
              <select
                value={niche}
                onChange={(e) => handleNicheChange(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-input px-4 py-3 text-white appearance-none cursor-pointer focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent transition-colors"
                style={{
                  backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%2367E452' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`,
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "right 16px center",
                }}
              >
                {niches.map((n) => (
                  <option key={n.value} value={n.value} className="bg-dark text-white">
                    {n.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Бюджет */}
            <SliderInput
              label="Ежемесячный рекламный бюджет"
              value={budget}
              min={50000}
              max={2000000}
              step={10000}
              format={(v) => `${formatNum(v)} ₽`}
              onChange={(v) => {
                setBudget(v);
                fireGoal();
              }}
            />

            {/* Средний чек */}
            <SliderInput
              label="Средний чек"
              value={avgCheck}
              min={5000}
              max={500000}
              step={5000}
              format={(v) => `${formatNum(v)} ₽`}
              onChange={(v) => {
                setAvgCheck(v);
                fireGoal();
              }}
            />

            {/* Конверсия */}
            <SliderInput
              label="Текущая конверсия сайта"
              value={conversion}
              min={0.5}
              max={10}
              step={0.5}
              format={(v) => `${v}%`}
              onChange={(v) => {
                setConversion(v);
                fireGoal();
              }}
            />
          </div>

          {/* Правая — результаты */}
          <div className="flex flex-col justify-center">
            <div className="bg-white/5 border border-accent/30 rounded-card p-6 md:p-8 flex flex-col gap-6">
              <ResultRow
                label="Лидов в месяц через нас"
                value={results.leads}
                suffix=""
                highlight={false}
              />
              <ResultRow
                label="Стоимость лида"
                value={results.costPerLead}
                suffix=" ₽"
                highlight={false}
              />
              <div className="border-t border-white/10 pt-6">
                <p className="text-gray-400 text-sm mb-1">ROI</p>
                <p className="text-accent text-4xl md:text-5xl font-bold">
                  <CountUp
                    key={results.roi}
                    end={results.roi}
                    duration={0.8}
                    suffix="%"
                    preserveValue
                  />
                </p>
              </div>
            </div>

            {/* CTA */}
            <button
              onClick={scrollToQuiz}
              className="mt-6 w-full bg-accent text-dark font-semibold py-3.5 rounded-btn hover:bg-accent/90 hover:shadow-[0_4px_24px_rgba(103,228,82,0.4)] transition-all duration-300 text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-dark"
            >
              Получить точный расчёт
            </button>
            <p className="text-gray-500 text-xs text-center mt-3">
              Расчёт приблизительный. Точные цифры — после анализа вашей ниши
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Slider ---------- */

function SliderInput({
  label,
  value,
  min,
  max,
  step,
  format,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  format: (v: number) => string;
  onChange: (v: number) => void;
}) {
  const pct = ((value - min) / (max - min)) * 100;

  return (
    <div>
      <div className="flex justify-between items-baseline mb-2">
        <label className="text-sm text-gray-400 font-medium">{label}</label>
        <span className="text-accent font-bold text-lg">{format(value)}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full h-2 rounded-full appearance-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        style={{
          background: `linear-gradient(to right, #67E452 0%, #67E452 ${pct}%, rgba(255,255,255,0.1) ${pct}%, rgba(255,255,255,0.1) 100%)`,
        }}
      />
      <style jsx>{`
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #67E452;
          border: 3px solid #212629;
          box-shadow: 0 0 8px rgba(103, 228, 82, 0.4);
          cursor: pointer;
          transition: box-shadow 0.2s;
        }
        input[type="range"]::-webkit-slider-thumb:hover {
          box-shadow: 0 0 16px rgba(103, 228, 82, 0.6);
        }
        input[type="range"]::-moz-range-thumb {
          width: 22px;
          height: 22px;
          border-radius: 50%;
          background: #67E452;
          border: 3px solid #212629;
          box-shadow: 0 0 8px rgba(103, 228, 82, 0.4);
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}

/* ---------- Result row ---------- */

function ResultRow({
  label,
  value,
  suffix,
  highlight,
}: {
  label: string;
  value: number;
  suffix: string;
  highlight: boolean;
}) {
  return (
    <div>
      <p className="text-gray-400 text-sm mb-1">{label}</p>
      <p
        className={`text-2xl md:text-3xl font-bold ${
          highlight ? "text-accent" : "text-white"
        }`}
      >
        <CountUp
          key={value}
          end={value}
          duration={0.8}
          separator=" "
          suffix={suffix}
          preserveValue
        />
      </p>
    </div>
  );
}
