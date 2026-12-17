"use client";

import { motion } from "motion/react";
import { startingPrices } from "@/content/site";
import { Counter } from "@/components/motion/counter";
import { TextReveal } from "@/components/motion/text-reveal";

export function StartingPrices() {
  return (
    <section aria-labelledby="prices-title" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-muted">//starting prices</p>
          <TextReveal as="h2" text="Honest numbers, upfront." className="font-display mt-3 text-[clamp(2.8rem,6vw,6rem)]" />
        </div>
        <p className="max-w-sm text-fg/70">
          Per piece, one-colour logo, GST extra. Final price depends on quantity, fabric and decoration. Mockups and revisions are free.
        </p>
      </div>

      <ul className="mt-14 grid grid-cols-1 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {startingPrices.map((p, i) => (
          <motion.li
            key={p.label}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ delay: i * 0.06, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className={`group relative border-b border-line py-8 sm:pr-6 ${i === startingPrices.length - 1 ? "sm:col-span-2 lg:col-span-1" : ""}`}
          >
            <p className="label text-muted">//{p.label.toLowerCase()} from</p>
            <p className="font-display mt-3 text-[clamp(3rem,5vw,4.8rem)] transition-colors group-hover:text-accent">
              <Counter value={p.value} prefix="₹" />
              {p.suffix && <span className="ml-2 font-mono text-base text-muted">{p.suffix}</span>}
            </p>
          </motion.li>
        ))}
        <li className="flex items-center border-b border-line py-8">
          <p className="label text-muted">(all prices are placeholders)</p>
        </li>
      </ul>
    </section>
  );
}
