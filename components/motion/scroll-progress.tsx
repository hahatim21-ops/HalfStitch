"use client";

import { motion, useScroll, useSpring } from "motion/react";

/** A thin "thread" along the top that fills as you scroll. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 220, damping: 40, restDelta: 0.001 });
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[120] h-[3px]">
      <div className="absolute inset-x-0 top-[1px] h-px text-fg/15 stitch-border" />
      <motion.div className="absolute inset-0 origin-left bg-accent" style={{ scaleX }} />
    </div>
  );
}
