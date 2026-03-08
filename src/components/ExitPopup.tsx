"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reachGoal, GOALS } from "@/lib/goals";

export default function ExitPopup({ formSubmitted = false }: { formSubmitted?: boolean }) {
  const [show, setShow] = useState(false);

  const handleMouseLeave = useCallback(
    (e: MouseEvent) => {
      if (e.clientY > 10) return;
      if (formSubmitted) return;
      if (typeof window !== "undefined" && sessionStorage.getItem("exit_popup_shown")) return;
      sessionStorage.setItem("exit_popup_shown", "1");
      setShow(true);
    },
    [formSubmitted]
  );

  useEffect(() => {
    // Только десктоп
    if (typeof window !== "undefined" && window.innerWidth < 768) return;
    document.addEventListener("mouseleave", handleMouseLeave);
    return () => document.removeEventListener("mouseleave", handleMouseLeave);
  }, [handleMouseLeave]);

  const handleCTA = () => {
    reachGoal(GOALS.CTA_CLICK);
    setShow(false);
    const el = document.getElementById("quiz");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[10000] flex items-center justify-center p-4"
          onClick={() => setShow(false)}
        >
          {/* Overlay */}
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeOut" as const }}
            className="relative bg-white rounded-2xl p-8 max-w-lg w-full shadow-[0_24px_80px_rgba(0,0,0,0.2)]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Крестик */}
            <button
              onClick={() => setShow(false)}
              className="absolute top-4 right-4 text-secondary hover:text-dark transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent rounded"
              aria-label="Закрыть"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>

            <div className="text-center">
              <div className="w-14 h-14 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-5">
                <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
                  <path d="M14 3L17 9L24 10L19 15L20 22L14 19L8 22L9 15L4 10L11 9L14 3Z" fill="#67E452" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-dark mb-3">
                Подождите! У нас есть предложение
              </h3>
              <p className="text-secondary mb-6">
                Получите бесплатный расчёт + первые 50 лидов в подарок
              </p>
              <button
                onClick={handleCTA}
                className="w-full bg-accent text-dark font-semibold py-3.5 rounded-btn hover:bg-accent/90 hover:shadow-[0_4px_24px_rgba(103,228,82,0.4)] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
              >
                Получить бесплатно
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
