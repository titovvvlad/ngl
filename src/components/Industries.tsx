"use client";

import { useRef, useEffect, useState } from "react";
import { motion, useInView } from "framer-motion";
import { getNicheFromURL, type NicheKey } from "@/lib/niche";

interface IndustryData {
  nicheKey: NicheKey;
  name: string;
  cpl: string;
  description: string;
  icon: React.ReactNode;
}

const industries: IndustryData[] = [
  {
    nicheKey: "ecom",
    name: "Ecommerce",
    cpl: "CPL от 180 ₽",
    description: "Контакты людей, ищущих товары в интернет-магазинах",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M6 6H4L2 20H22L20 6H18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 6C9 3.79 10.79 2 13 2C15.21 2 17 3.79 17 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M9 12H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    nicheKey: "auto",
    name: "Автодилеры",
    cpl: "CPL от 350 ₽",
    description: "Люди, сравнивающие автомобили и условия покупки",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 16H21M5 16L7 8H17L19 16M7 20H9M15 20H17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="8" cy="16" r="2" stroke="currentColor" strokeWidth="2" />
        <circle cx="16" cy="16" r="2" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    nicheKey: "med",
    name: "Медицина",
    cpl: "CPL от 280 ₽",
    description: "Пациенты, ищущие специализацию и клиники",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    nicheKey: "edu",
    name: "Онлайн-образование",
    cpl: "CPL от 200 ₽",
    description: "Люди, готовые учиться и проходить курсы",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L2 9L12 15L22 9L12 3Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M6 12V18C6 18 8.5 21 12 21C15.5 21 18 18 18 18V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    nicheKey: "realty",
    name: "Недвижимость",
    cpl: "CPL от 150 ₽",
    description: "Покупатели, смотрящие объекты и сравнивающие цены",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M3 22V10L12 3L21 10V22H15V15H9V22H3Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    nicheKey: "finance",
    name: "Финансы",
    cpl: "CPL от 320 ₽",
    description: "Клиенты, сравнивающие кредиты и финансовые продукты",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M12 7V17M9.5 9C9.5 9 10 8 12 8C14 8 14.5 9 14.5 10C14.5 11.5 12 12 12 12C12 12 9.5 12.5 9.5 14C9.5 15 10 16 12 16C14 16 14.5 15 14.5 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

function IndustryCard({
  data,
  index,
  highlighted,
}: {
  data: IndustryData;
  index: number;
  highlighted: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`bg-white rounded-card p-6 shadow-[0_4px_24px_rgba(0,0,0,0.06)] hover:-translate-y-2 hover:shadow-[0_12px_40px_rgba(0,0,0,0.1)] transition-all duration-300 group relative overflow-hidden ${
        highlighted ? "border-2 border-accent" : "border border-transparent hover:border-t-4 hover:border-t-accent"
      }`}
    >
      {highlighted && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-accent" />
      )}
      <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
        {data.icon}
      </div>
      <h3 className="font-bold text-dark text-lg mb-1">{data.name}</h3>
      <p className="text-accent font-bold text-sm mb-2">{data.cpl}</p>
      <p className="text-secondary text-sm leading-relaxed">
        {data.description}
      </p>
    </motion.div>
  );
}

export default function Industries() {
  const headRef = useRef<HTMLDivElement>(null);
  const headInView = useInView(headRef, { once: true, margin: "-60px" });
  const [activeNiche, setActiveNiche] = useState<NicheKey>("default");

  useEffect(() => {
    setActiveNiche(getNicheFromURL());
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={headRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-[42px] font-bold text-dark mb-4">
            Работает в любой нише
          </h2>
          <p className="text-secondary text-base md:text-lg">
            Более 400 проектов в 6+ отраслях
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {industries.map((ind, i) => (
            <IndustryCard
              key={ind.nicheKey}
              data={ind}
              index={i}
              highlighted={activeNiche === ind.nicheKey}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
