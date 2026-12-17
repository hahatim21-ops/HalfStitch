"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { services, type Service } from "@/content/services";
import { FlipGarment } from "@/components/motion/flip-garment";
import { TextReveal } from "@/components/motion/text-reveal";

function TiltCard({ s, i }: { s: Service; i: number }) {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const rx = useSpring(useTransform(my, [0, 1], reduce ? [0, 0] : [8, -8]), { stiffness: 200, damping: 20 });
  const ry = useSpring(useTransform(mx, [0, 1], reduce ? [0, 0] : [-10, 10]), { stiffness: 200, damping: 20 });
  const gx = useTransform(mx, (v) => `${v * 100}%`);
  const gy = useTransform(my, (v) => `${v * 100}%`);

  return (
    <motion.li
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] }}
      className="[perspective:1200px]"
    >
      <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d" }} className="h-full">
        <Link
          ref={ref}
          href={`/services/${s.slug}`}
          data-cursor="VIEW"
          onPointerMove={(e) => {
            const r = ref.current!.getBoundingClientRect();
            mx.set((e.clientX - r.left) / r.width);
            my.set((e.clientY - r.top) / r.height);
          }}
          onPointerLeave={() => {
            mx.set(0.5);
            my.set(0.5);
          }}
          className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-surface p-6 transition-colors duration-500 hover:border-accent/60"
        >
          <motion.span
            aria-hidden
            className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{
              background: useTransform([gx, gy], ([x, y]) => `radial-gradient(420px circle at ${x} ${y}, rgba(245,228,0,0.10), transparent 60%)`),
            }}
          />
          <div className="flex items-start justify-between">
            <span className="label text-muted">//{String(i + 1).padStart(2, "0")}</span>
            <ArrowUpRight className="size-5 text-muted transition-all duration-500 group-hover:rotate-45 group-hover:text-accent" />
          </div>
          <div className="relative mx-auto my-4 h-52 w-44 [transform:translateZ(40px)]">
            <span className="pointer-events-none absolute inset-x-4 bottom-0 h-4 rounded-[50%] bg-black/30 blur-md" />
            <FlipGarment art={{ kind: s.kind, color: s.color, accent: s.accent }} back={undefined} alt={s.name} className="h-full w-full" />
          </div>
          <h3 className="font-display mt-auto text-3xl sm:text-4xl">{s.name}</h3>
          <p className="mt-2 text-sm text-fg/65">{s.short}</p>
        </Link>
      </motion.div>
    </motion.li>
  );
}

export function ServiceGrid() {
  return (
    <section id="services" aria-labelledby="services-title" className="mx-auto max-w-[1440px] scroll-mt-20 px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-muted">//what we make</p>
          <TextReveal as="h2" text={"Everything your\nteam wears."} className="font-display mt-3 text-[clamp(3rem,7vw,7rem)]" />
        </div>
        <p className="max-w-sm text-fg/70">
          Designed, printed, embroidered and stitched under one roof in Lower Parel. Hover a card to see the back.
        </p>
      </div>
      <ul className="mt-14 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <TiltCard key={s.slug} s={s} i={i} />
        ))}
        <motion.li
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-col justify-between rounded-[1.75rem] bg-accent p-6 text-accent-ink"
        >
          <p className="font-mono text-xs">//something else?</p>
          <p className="font-display my-8 text-5xl">If it can be printed, stitched or sewn, ask.</p>
          <Link href="/#quote" className="self-start rounded-full bg-ink px-5 py-3 text-sm font-semibold text-bone">
            Tell us what you need
          </Link>
        </motion.li>
      </ul>
    </section>
  );
}
