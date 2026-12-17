"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { safeSession } from "@/lib/utils";

const WORD = "HALFSTITCH".split("");
const EASE = [0.76, 0, 0.24, 1] as const;

/**
 * Needle-and-thread preloader (max ~1.8s). A thread stitches across the screen, the wordmark
 * stitches in, then the curtain splits upward. Skipped on repeat visits in the same session
 * (the inline head script adds `hs-seen` to <html> so it never flashes).
 */
export function Preloader() {
  const reduce = useReducedMotion();
  const [phase, setPhase] = useState<"run" | "exit" | "done">("run");

  useEffect(() => {
    if (document.documentElement.classList.contains("hs-seen")) {
      setPhase("done");
      return;
    }
    document.documentElement.classList.add("hs-loading");
    const total = reduce ? 350 : 1150;
    const t1 = setTimeout(() => setPhase("exit"), total);
    const t2 = setTimeout(() => {
      setPhase("done");
      safeSession("hs-seen", "1");
      document.documentElement.classList.remove("hs-loading");
      window.dispatchEvent(new Event("hs-preloader-done"));
    }, total + (reduce ? 250 : 650));
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [reduce]);

  if (phase === "done") return null;

  return (
    <div className="preloader fixed inset-0 z-[200] pointer-events-none" aria-hidden>
      {/* two curtain halves */}
      {[0, 1].map((i) => (
        <motion.div
          key={i}
          className="absolute top-0 h-full w-1/2 bg-ink"
          style={{ left: i === 0 ? 0 : "50%" }}
          initial={{ y: 0 }}
          animate={phase === "exit" ? (reduce ? { opacity: 0 } : { y: "-102%" }) : { y: 0 }}
          transition={{ duration: reduce ? 0.25 : 0.6, ease: EASE, delay: reduce ? 0 : i * 0.06 }}
        />
      ))}

      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center"
        animate={phase === "exit" ? { opacity: 0, y: reduce ? 0 : -40 } : { opacity: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
      >
        {/* thread + needle */}
        <svg className="absolute left-0 top-1/2 h-24 w-full -translate-y-1/2" viewBox="0 0 1000 100" preserveAspectRatio="none">
          <motion.path
            d="M-10 70 C 150 70, 200 30, 350 50 S 600 80, 760 45 S 960 40, 1010 52"
            fill="none"
            stroke="#F5E400"
            strokeWidth="1.5"
            strokeDasharray="10 7"
            vectorEffect="non-scaling-stroke"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: reduce ? 0 : 0.75, ease: [0.65, 0, 0.35, 1] }}
          />
        </svg>
        <motion.div
          className="absolute top-1/2 h-px w-10 -translate-y-1/2 bg-bone"
          style={{ boxShadow: "0 0 12px #F5E400" }}
          initial={{ left: "-5%" }}
          animate={{ left: "105%" }}
          transition={{ duration: reduce ? 0 : 0.75, ease: [0.65, 0, 0.35, 1] }}
        />

        <div className="relative flex overflow-hidden px-4 font-display text-[clamp(2.6rem,9vw,8rem)] text-bone">
          {WORD.map((ch, i) => (
            <motion.span
              key={i}
              className="inline-block"
              initial={{ y: "105%" }}
              animate={{ y: 0 }}
              transition={{ duration: reduce ? 0 : 0.5, ease: EASE, delay: reduce ? 0 : 0.35 + i * 0.035 }}
            >
              {ch}
            </motion.span>
          ))}
        </div>
        <motion.div
          className="mt-3 h-[2px] w-[min(70vw,560px)] text-signal stitch-border"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          style={{ originX: 0 }}
          transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.5, ease: EASE }}
        />
        <p className="label mt-4 text-studio/70">//made to your mark</p>
      </motion.div>
    </div>
  );
}
