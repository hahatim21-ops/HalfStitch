"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { reasons } from "@/content/site";
import { cn } from "@/lib/utils";

function Reason({ r, i }: { r: (typeof reasons)[number]; i: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const lit = useInView(ref, { margin: "-42% 0px -42% 0px" });
  return (
    <li ref={ref} className="border-b border-line py-10 first:pt-0">
      <motion.div animate={{ opacity: lit ? 1 : 0.28, x: lit ? 0 : -6 }} transition={{ duration: 0.45 }}>
        <p className={cn("font-mono text-xs transition-colors", lit ? "text-accent" : "text-muted")}>0{i + 1}</p>
        <h3 className="font-display mt-2 text-[clamp(2.2rem,4.4vw,4.4rem)]">{r.title}</h3>
        <p className="mt-3 max-w-lg text-lg text-fg/70">{r.body}</p>
      </motion.div>
    </li>
  );
}

export function WhyHalfstitch() {
  return (
    <section aria-labelledby="why-title" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <p className="label text-muted">//why halfstitch</p>
          <h2 id="why-title" className="font-display mt-3 text-[clamp(3rem,7vw,7rem)]">
            Half the
            <br />
            hassle.
            <br />
            <span className="text-accent">All the stitch.</span>
          </h2>
        </div>
        <ul>
          {reasons.map((r, i) => (
            <Reason key={r.title} r={r} i={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
