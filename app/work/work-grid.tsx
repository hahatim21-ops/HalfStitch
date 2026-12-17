"use client";

import { useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import { caseStudies } from "@/content/caseStudies";
import { CaseCard } from "@/components/home/case-studies";
import { cn } from "@/lib/utils";

const FILTERS = ["All", "Team & Sport", "Corporate", "Events", "Streetwear"] as const;

export function WorkGrid() {
  const [f, setF] = useState<(typeof FILTERS)[number]>("All");
  const list = caseStudies.filter((c) => f === "All" || c.category === f);
  return (
    <section className="mx-auto max-w-[1440px] px-5 pb-24 sm:px-8 lg:px-10">
      <LayoutGroup>
        <div role="toolbar" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {FILTERS.map((x) => (
            <motion.button
              layout
              key={x}
              type="button"
              aria-pressed={f === x}
              onClick={() => setF(x)}
              className={cn("relative rounded-full border px-4 py-2 text-sm", f === x ? "border-accent text-accent-ink" : "border-line text-fg/80 hover:text-fg")}
            >
              {f === x && <motion.span layoutId="work-filter" className="absolute inset-0 rounded-full bg-accent" transition={{ type: "spring", stiffness: 420, damping: 34 }} />}
              <span className="relative">{x}</span>
            </motion.button>
          ))}
        </div>
        <motion.ul layout className="mt-10 grid gap-x-6 gap-y-14 md:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {list.map((c) => (
              <motion.li
                layout
                key={c.slug}
                initial={{ opacity: 0, scale: 0.94, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ type: "spring", stiffness: 260, damping: 30 }}
              >
                <CaseCard c={c} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </LayoutGroup>
    </section>
  );
}
