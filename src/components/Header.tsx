"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PHONE, PHONE_HREF } from "@/lib/constants";
import { reachGoal, GOALS } from "@/lib/goals";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const handlePhoneClick = () => reachGoal(GOALS.PHONE_CLICK);

  const handleCTAClick = () => {
    reachGoal(GOALS.CTA_CLICK);
    setMenuOpen(false);
    const el = document.getElementById("quiz");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-[0_2px_20px_rgba(0,0,0,0.08)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 md:h-[72px]">
        {/* Логотип */}
        <a href="/" className="flex items-center gap-2 group">
          <svg
            width="32"
            height="32"
            viewBox="0 0 32 32"
            fill="none"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="8" fill="#67E452" />
            <path
              d="M8 22L14 10L18 18L24 8"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M21 8H24V11"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="font-bold text-lg md:text-xl text-dark group-hover:text-accent transition-colors">
            NetGrowthLab
          </span>
        </a>

        {/* Десктоп: телефон + CTA */}
        <div className="hidden md:flex items-center gap-6">
          <a
            href={PHONE_HREF}
            onClick={handlePhoneClick}
            className="text-dark font-semibold hover:text-accent transition-colors"
          >
            {PHONE}
          </a>
          <button
            onClick={handleCTAClick}
            className="bg-accent text-dark font-semibold px-6 py-2.5 rounded-btn hover:bg-accent/90 hover:shadow-[0_4px_20px_rgba(103,228,82,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          >
            Получить расчёт
          </button>
        </div>

        {/* Мобайл: телефон + бургер */}
        <div className="flex md:hidden items-center gap-3">
          <a
            href={PHONE_HREF}
            onClick={handlePhoneClick}
            className="p-2 text-dark hover:text-accent transition-colors"
            aria-label="Позвонить"
          >
            <svg
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
            </svg>
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="p-2 text-dark hover:text-accent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
            aria-label={menuOpen ? "Закрыть меню" : "Открыть меню"}
          >
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            >
              {menuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Мобильное меню */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-white/95 backdrop-blur-md border-t border-gray-100 overflow-hidden"
          >
            <div className="flex flex-col items-center gap-4 py-6 px-4">
              <a
                href={PHONE_HREF}
                onClick={handlePhoneClick}
                className="text-dark font-semibold text-lg"
              >
                {PHONE}
              </a>
              <button
                onClick={handleCTAClick}
                className="w-full bg-accent text-dark font-semibold px-6 py-3 rounded-btn hover:bg-accent/90 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Получить расчёт
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
