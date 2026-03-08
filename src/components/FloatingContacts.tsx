"use client";

import { motion } from "framer-motion";
import { TELEGRAM_LINK, WHATSAPP_LINK } from "@/lib/constants";

export default function FloatingContacts() {
  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-[9998] flex flex-col gap-3">
      {/* Telegram — только десктоп */}
      <motion.a
        href={TELEGRAM_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden md:flex w-12 h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.12)] items-center justify-center hover:scale-110 transition-transform group relative"
        whileHover={{ scale: 1.1 }}
        aria-label="Telegram"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M21.2 3.1L2.6 10.3C1.5 10.7 1.5 11.5 2.4 11.8L7.2 13.3L18 7.2C18.5 6.9 18.9 7 18.5 7.4L9.6 15.3H9.6L9.6 15.3L9.2 20.3C9.7 20.3 9.9 20.1 10.2 19.8L12.6 17.5L17.4 21.1C18.3 21.6 18.9 21.3 19.1 20.3L22.1 4.6C22.4 3.3 21.7 2.8 21.2 3.1Z"
            fill="#2AABEE"
          />
        </svg>
        <span className="absolute right-full mr-2 bg-dark text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          Telegram
        </span>
      </motion.a>

      {/* WhatsApp — всегда */}
      <motion.a
        href={WHATSAPP_LINK}
        target="_blank"
        rel="noopener noreferrer"
        className="flex w-12 h-12 rounded-full bg-white shadow-[0_4px_20px_rgba(0,0,0,0.12)] items-center justify-center hover:scale-110 transition-transform group relative"
        whileHover={{ scale: 1.1 }}
        aria-label="WhatsApp"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
          <path
            d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
            fill="#25D366"
          />
          <path
            d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.832-1.438A9.955 9.955 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18a7.96 7.96 0 01-4.108-1.138l-.292-.175-3.036.796.81-2.961-.192-.304A7.963 7.963 0 014 12c0-4.411 3.589-8 8-8s8 3.589 8 8-3.589 8-8 8z"
            fill="#25D366"
          />
        </svg>
        <span className="absolute right-full mr-2 bg-dark text-white text-xs px-3 py-1.5 rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          WhatsApp
        </span>
      </motion.a>
    </div>
  );
}
