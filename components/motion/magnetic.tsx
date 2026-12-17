"use client";

import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import Link from "next/link";
import { cn } from "@/lib/utils";

/** Pulls its child slightly toward the cursor while hovered. */
export function Magnetic({ children, strength = 0.32, className }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 18, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 260, damping: 18, mass: 0.6 });

  const onMove = (e: React.PointerEvent) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    x.set((e.clientX - (r.left + r.width / 2)) * strength);
    y.set((e.clientY - (r.top + r.height / 2)) * strength);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };
  return (
    <motion.div ref={ref} className={cn("inline-block", className)} style={{ x: sx, y: sy }} onPointerMove={onMove} onPointerLeave={reset}>
      {children}
    </motion.div>
  );
}

type BtnProps = {
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "secondary" | "ghost";
  children: React.ReactNode;
  className?: string;
  external?: boolean;
  type?: "button" | "submit";
  disabled?: boolean;
  ariaLabel?: string;
};

/** Brand button with a magnetic pull and a fill-sweep hover. */
export function MagneticButton({ href, onClick, variant = "primary", children, className, external, type = "button", disabled, ariaLabel }: BtnProps) {
  const base =
    "group relative inline-flex items-center gap-2 overflow-hidden rounded-full px-6 py-3.5 text-sm font-semibold tracking-tight transition-colors duration-300 disabled:opacity-40";
  const styles = {
    primary: "bg-accent text-accent-ink",
    secondary: "border border-fg/25 text-fg hover:text-accent-ink",
    ghost: "text-fg underline-offset-4 hover:underline",
  }[variant];
  const fill =
    variant === "ghost" ? null : (
      <span
        aria-hidden
        className={cn(
          "absolute inset-0 -z-0 origin-bottom scale-y-0 rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100",
          variant === "primary" ? "bg-fg" : "bg-accent",
        )}
      />
    );
  const inner = (
    <>
      {fill}
      <span className={cn("relative z-10 flex items-center gap-2", variant === "primary" && "group-hover:text-bg")}>{children}</span>
    </>
  );
  const cls = cn(base, styles, className);
  return (
    <Magnetic>
      {href ? (
        external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className={cls} aria-label={ariaLabel}>
            {inner}
          </a>
        ) : (
          <Link href={href} className={cls} aria-label={ariaLabel}>
            {inner}
          </Link>
        )
      ) : (
        <button type={type} onClick={onClick} className={cls} disabled={disabled} aria-label={ariaLabel}>
          {inner}
        </button>
      )}
    </Magnetic>
  );
}
