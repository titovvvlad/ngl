"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { reachGoal, GOALS } from "@/lib/goals";

export default function StickyCTA({ formSubmitted = false }: { formSubmitted?: boolean }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClick = () => {
    reachGoal(GOALS.CTA_CLICK);
    const el = document.getElementById("quiz");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  if (formSubmitted) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" as const }}
          className="fixed bottom-0 left-0 right-0 z-[9999] md:hidden"
        >
          <button
            onClick={handleClick}
            className="w-full h-14 bg-accent text-dark font-semibold text-base focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-inset active:bg-accent/90"
          >
            Получить расчёт
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
