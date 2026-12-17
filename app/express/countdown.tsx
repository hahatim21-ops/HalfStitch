"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";

const IST_OFFSET = 5.5 * 60 * 60 * 1000;

/** Milliseconds until the next 1 PM in India Standard Time. */
function untilCutoff(now = Date.now()) {
  const ist = new Date(now + IST_OFFSET); // shifted clock; read with getUTC*
  const cutoff = Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate(), 13, 0, 0) - IST_OFFSET;
  const passed = now >= cutoff;
  const target = passed ? cutoff + 24 * 60 * 60 * 1000 : cutoff;
  return { ms: target - now, passed };
}

function Digit({ v, label }: { v: number; label: string }) {
  const s = String(v).padStart(2, "0");
  return (
    <div className="flex flex-col items-center">
      <div className="flex">
        {s.split("").map((d, i) => (
          <span key={i} className="relative inline-block h-[1em] w-[0.55em] overflow-hidden text-center">
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={d}
                className="absolute inset-0"
                initial={{ y: "-100%" }}
                animate={{ y: "0%" }}
                exit={{ y: "100%" }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                {d}
              </motion.span>
            </AnimatePresence>
          </span>
        ))}
      </div>
      <span className="label mt-2 text-muted">{label}</span>
    </div>
  );
}

export function Countdown() {
  const [state, setState] = useState<{ ms: number; passed: boolean } | null>(null);
  useEffect(() => {
    const tick = () => setState(untilCutoff());
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  const ms = state?.ms ?? 0;
  const h = Math.floor(ms / 3.6e6);
  const m = Math.floor((ms % 3.6e6) / 6e4);
  const s = Math.floor((ms % 6e4) / 1000);

  return (
    <div className="rounded-[2rem] border border-line bg-surface p-6 sm:p-10" aria-live="off">
      <p className="label text-muted">
        {state?.passed ? "//today's 1 PM cut-off has passed. tomorrow's clock:" : "//time left to order for same-day (1 PM IST cut-off)"}
      </p>
      <div className="font-display mt-4 flex items-end gap-4 text-[clamp(4rem,14vw,11rem)] leading-none sm:gap-8" role="timer" aria-label={`${h} hours ${m} minutes until the 1 PM cut-off`}>
        <Digit v={h} label="hours" />
        <span className="pb-8 text-accent">:</span>
        <Digit v={m} label="minutes" />
        <span className="pb-8 text-accent">:</span>
        <Digit v={s} label="seconds" />
      </div>
    </div>
  );
}
