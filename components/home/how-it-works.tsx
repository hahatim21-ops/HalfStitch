"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { steps } from "@/content/site";
import { TextReveal } from "@/components/motion/text-reveal";
import { cn } from "@/lib/utils";

// one wave per step; step centres at 10%, 30%, 50%, 70%, 90%
const PATH =
  "M50 0 C50 40, 50 60, 50 100 C50 150, 85 150, 85 200 C85 250, 50 250, 50 300 C50 350, 15 350, 15 400 C15 450, 50 450, 50 500 C50 550, 85 550, 85 600 C85 650, 50 650, 50 700 C50 750, 15 750, 15 800 C15 850, 50 850, 50 900 L50 1000";

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const len = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section aria-labelledby="how-title" className="mx-auto max-w-[1200px] px-5 py-24 sm:px-8 sm:py-32">
      <div className="text-center">
        <p className="label text-muted">//how it works</p>
        <TextReveal as="h2" text="Five steps. One thread." className="font-display mt-3 text-[clamp(3rem,7vw,7rem)]" />
      </div>
      <div ref={ref} className="relative mt-16">
        <svg aria-hidden viewBox="0 0 100 1000" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
          <path d={PATH} fill="none" stroke="var(--line)" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeDasharray="6 6" />
          <motion.path
            d={PATH}
            fill="none"
            stroke="var(--accent)"
            strokeWidth="3"
            vectorEffect="non-scaling-stroke"
            style={reduce ? undefined : { pathLength: len }}
          />
        </svg>
        <ol className="relative grid grid-rows-5">
          {steps.map((s, i) => {
            const right = i % 2 === 0;
            return (
              <li key={s.title} className="flex min-h-[230px] items-center sm:min-h-[260px]">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  className={cn(
                    "w-[78%] rounded-3xl border border-line bg-bg/85 p-6 backdrop-blur-sm sm:w-[42%] sm:p-8",
                    right ? "ml-auto" : "mr-auto",
                  )}
                >
                  <span className="pill-yellow">step 0{i + 1}</span>
                  <h3 className="font-display mt-4 text-4xl sm:text-5xl">{s.title}</h3>
                  <p className="mt-2 text-fg/70">{s.body}</p>
                </motion.div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
