"use client";

import { motion } from "motion/react";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function WhatsAppFloat() {
  return (
    <motion.a
      href={site.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with HALFSTITCH on WhatsApp"
      className="group fixed bottom-5 right-5 z-[95] flex items-center gap-2 rounded-full bg-accent p-3.5 text-accent-ink shadow-[0_10px_30px_rgba(0,0,0,0.35)] sm:bottom-7 sm:right-7"
      initial={{ scale: 0, rotate: -30 }}
      animate={{ scale: 1, rotate: 0 }}
      transition={{ delay: 2.2, type: "spring", stiffness: 260, damping: 18 }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      <WhatsAppIcon className="size-6" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-[max-width] duration-500 group-hover:max-w-40 sm:inline">
        WhatsApp us
      </span>
      <span aria-hidden className="absolute inset-0 -z-10 animate-ping rounded-full bg-accent opacity-25 [animation-duration:2.6s]" />
    </motion.a>
  );
}
