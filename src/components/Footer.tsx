"use client";

import { PHONE, PHONE_HREF, LEGAL, SITE } from "@/lib/constants";
import { reachGoal, GOALS } from "@/lib/goals";

export default function Footer() {
  return (
    <footer className="py-10 md:py-14" style={{ background: "#0f1113" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center md:items-start justify-between gap-8">
          {/* Логотип */}
          <div className="flex flex-col items-center md:items-start gap-3">
            <a href="/" className="flex items-center gap-2">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <rect width="32" height="32" rx="8" fill="#67E452" />
                <path d="M8 22L14 10L18 18L24 8" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 8H24V11" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="text-white font-bold text-lg">NetGrowthLab</span>
            </a>
            <a
              href={PHONE_HREF}
              onClick={() => reachGoal(GOALS.PHONE_CLICK)}
              className="text-gray-400 hover:text-accent transition-colors font-medium"
            >
              {PHONE}
            </a>
          </div>

          {/* Юрлицо + ссылки */}
          <div className="flex flex-col items-center md:items-end gap-2 text-sm text-gray-500">
            <span>{LEGAL}</span>
            <a
              href={`https://${SITE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-accent transition-colors"
            >
              {SITE}
            </a>
            <a href="#" className="hover:text-accent transition-colors">
              Политика конфиденциальности
            </a>
            <span className="mt-2 text-gray-600">
              © 2026 NetGrowthLab. Все права защищены.
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
