"use client";

import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";

/** Moves its content at a different rate to the page. speed > 0 lags behind, < 0 runs ahead. */
export function Parallax({
  children,
  speed = 0.2,
  className,
  axis = "y",
}: {
  children: React.ReactNode;
  speed?: number;
  className?: string;
  axis?: "x" | "y";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const v = useTransform(scrollYProgress, [0, 1], reduce ? ["0%", "0%"] : [`${-speed * 100}%`, `${speed * 100}%`]);
  return (
    <div ref={ref} className={cn("relative", className)}>
      <motion.div className="h-full w-full will-change-transform" style={axis === "y" ? { y: v } : { x: v }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Giant faded outline word that drifts slower than the content around it. */
export function OutlineWord({
  word,
  className,
  speed = 0.25,
  size = "clamp(7rem,26vw,26rem)",
}: {
  word: string;
  className?: string;
  speed?: number;
  size?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-120 * speed * 4, 120 * speed * 4]);
  return (
    <div ref={ref} aria-hidden className={cn("pointer-events-none absolute inset-x-0 flex justify-center overflow-hidden", className)}>
      <motion.span className="outline-type block" style={{ y, fontSize: size }}>
        {word}
      </motion.span>
    </div>
  );
}
