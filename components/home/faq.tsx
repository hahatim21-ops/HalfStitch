"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { faqs as allFaqs, type FaqItem } from "@/content/faq";
import { TextReveal } from "@/components/motion/text-reveal";
import { cn } from "@/lib/utils";

export function FaqList({ items, defaultOpen = 0 }: { items: FaqItem[]; defaultOpen?: number | null }) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const base = useId();
  return (
    <ul className="border-t border-line">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <li key={f.id} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`${base}-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`${base}-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className={cn("text-xl font-medium transition-colors sm:text-2xl", isOpen ? "text-accent" : "group-hover:text-accent")}>{f.q}</span>
                <motion.span
                  aria-hidden
                  animate={{ rotate: isOpen ? 45 : 0 }}
                  transition={{ type: "spring", stiffness: 400, damping: 22 }}
                  className={cn("grid size-10 shrink-0 place-items-center rounded-full border text-2xl leading-none", isOpen ? "border-accent bg-accent text-accent-ink" : "border-line")}
                >
                  +
                </motion.span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  id={`${base}-a-${i}`}
                  role="region"
                  aria-labelledby={`${base}-q-${i}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-3xl pb-7 text-lg text-fg/70">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-title" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="label text-muted">//faq</p>
          <TextReveal as="h2" text={"Questions,\nanswered."} className="font-display mt-3 text-[clamp(3rem,6vw,6rem)]" />
        </div>
        <FaqList items={allFaqs} />
      </div>
    </section>
  );
}
