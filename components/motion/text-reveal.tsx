"use client";

import { motion, useReducedMotion } from "motion/react";
import { cn } from "@/lib/utils";

type Tag = "h1" | "h2" | "h3" | "p" | "span" | "div";

/**
 * Splits text into lines (by "\n") and words, then slides each word up from behind a mask
 * with a stagger when the element scrolls into view.
 */
export function TextReveal({
  text,
  as = "h2",
  className,
  delay = 0,
  stagger = 0.045,
  once = true,
  highlight,
  trigger,
}: {
  /** when provided, animates on this flag instead of on scroll-into-view */
  trigger?: boolean;
  text: string;
  as?: Tag;
  className?: string;
  delay?: number;
  stagger?: number;
  once?: boolean;
  /** words (exact match, case-insensitive) rendered in the accent colour */
  highlight?: string[];
}) {
  const reduce = useReducedMotion();
  const MotionTag = motion[as];
  const lines = text.split("\n");
  let i = 0;
  const hl = (highlight ?? []).map((w) => w.toLowerCase());
  return (
    <MotionTag
      className={cn(className)}
      initial="hidden"
      {...(trigger === undefined
        ? { whileInView: "show", viewport: { once, margin: "0px 0px -12% 0px" } }
        : { animate: trigger ? "show" : "hidden" })}
      aria-label={text.replace(/\n/g, " ")}
    >
      {lines.map((line, li) => (
        <span key={li} className="block" aria-hidden>
          {line.split(" ").map((word, wi) => {
            const idx = i++;
            const isHl = hl.includes(word.toLowerCase().replace(/[.,!?]/g, ""));
            return (
              <span key={wi} className="inline-block overflow-hidden pb-[0.08em] align-bottom -mb-[0.08em]">
                <motion.span
                  className={cn("inline-block will-change-transform", isHl && "text-accent")}
                  variants={{
                    hidden: reduce ? { opacity: 0 } : { y: "110%", rotate: 4 },
                    show: reduce
                      ? { opacity: 1, transition: { duration: 0.4, delay } }
                      : {
                          y: "0%",
                          rotate: 0,
                          transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1], delay: delay + idx * stagger },
                        },
                  }}
                >
                  {word}
                  {wi < line.split(" ").length - 1 ? " " : ""}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </MotionTag>
  );
}

/** Simple fade-up on enter for blocks of content. */
export function FadeUp({
  children,
  className,
  delay = 0,
  y = 28,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay }}
    >
      {children}
    </motion.div>
  );
}
