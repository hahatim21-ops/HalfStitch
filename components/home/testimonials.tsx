"use client";

import { useState } from "react";
import { AnimatePresence, motion, type PanInfo } from "motion/react";
import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { aggregateRating, testimonials } from "@/content/testimonials";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";
import { TextReveal } from "@/components/motion/text-reveal";

const TILTS = [-5, 6, -7, 4, -6];
const TINTS = ["bg-accent text-accent-ink", "bg-surface text-fg", "bg-bone text-ink", "bg-surface-2 text-fg", "bg-studio text-ink"];

export function Testimonials() {
  // order[0] is the top card
  const [order, setOrder] = useState(() => testimonials.map((_, i) => i));
  const [exitDir, setExitDir] = useState(1);

  const cycle = (dir: number) => {
    setExitDir(dir);
    setOrder((o) => (dir > 0 ? [...o.slice(1), o[0]] : [o[o.length - 1], ...o.slice(0, -1)]));
  };

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (Math.abs(info.offset.x) > 110 || Math.abs(info.velocity.x) > 600) cycle(info.offset.x > 0 ? 1 : -1);
  };

  const visible = order.slice(0, 4);

  return (
    <section aria-labelledby="reviews-title" className="overflow-hidden py-24 sm:py-32">
      <div className="mx-auto grid max-w-[1440px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:px-10">
        <div>
          <p className="label text-muted">//what clients say</p>
          <TextReveal as="h2" text={"Worn, washed,\nreviewed."} className="font-display mt-3 text-[clamp(3rem,7vw,7rem)]" />
          <div className="mt-8 inline-flex items-center gap-3 rounded-full border border-line px-4 py-2">
            <span className="flex text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="size-4 fill-current" />
              ))}
            </span>
            <span className="font-mono text-sm">
              {aggregateRating.value}★ {aggregateRating.label}
            </span>
          </div>
          <p className="label mt-4 text-muted">
            //placeholder reviews for the demo: replace with real, verified reviews before launch
          </p>
          <div className="mt-8 flex gap-3">
            <button type="button" aria-label="Previous review" onClick={() => cycle(-1)} className="grid size-12 place-items-center rounded-full border border-line hover:border-accent hover:text-accent">
              <ArrowLeft className="size-5" />
            </button>
            <button type="button" aria-label="Next review" onClick={() => cycle(1)} className="grid size-12 place-items-center rounded-full border border-line hover:border-accent hover:text-accent">
              <ArrowRight className="size-5" />
            </button>
          </div>
        </div>

        <div className="relative mx-auto h-[420px] w-full max-w-[520px] sm:h-[460px]" aria-live="polite">
          <AnimatePresence initial={false} custom={exitDir}>
            {visible
              .map((ti, depth) => {
                const t = testimonials[ti];
                const top = depth === 0;
                return (
                  <motion.figure
                    key={ti}
                    custom={exitDir}
                    data-cursor={top ? "DRAG" : undefined}
                    className={`absolute inset-0 flex cursor-grab flex-col justify-between rounded-[2rem] p-8 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.5)] active:cursor-grabbing sm:p-10 ${TINTS[ti % TINTS.length]}`}
                    style={{ zIndex: 10 - depth }}
                    initial={{ scale: 0.9, y: 40, opacity: 0 }}
                    animate={{ scale: 1 - depth * 0.05, y: depth * 22, rotate: top ? 0 : TILTS[ti % TILTS.length], opacity: depth > 2 ? 0 : 1 }}
                    exit={{
                      x: exitDir * 600,
                      rotate: exitDir * 24,
                      opacity: 0,
                      transition: { duration: 0.5, ease: [0.32, 0, 0.67, 0] },
                    }}
                    transition={{ type: "spring", stiffness: 260, damping: 26 }}
                    drag={top ? "x" : false}
                    dragSnapToOrigin
                    dragElastic={0.7}
                    whileDrag={{ rotate: 0, scale: 1.02 }}
                    onDragEnd={top ? onDragEnd : undefined}
                    aria-hidden={!top}
                  >
                    <span aria-hidden className="font-display text-8xl leading-none opacity-30">
                      &ldquo;
                    </span>
                    <blockquote className="font-display text-[clamp(1.8rem,3.2vw,2.6rem)] leading-[1.02]">{t.quote}</blockquote>
                    <figcaption className="mt-6 font-mono text-xs uppercase">
                      {t.name} · {t.role}, {t.org}
                    </figcaption>
                  </motion.figure>
                );
              })
              .reverse()}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-20 border-y border-line py-5">
        <VelocityMarquee baseVelocity={-1.2}>
          {testimonials.map((t) => (
            <span key={t.name} className="flex items-center gap-6 px-6 text-lg">
              <span className="text-fg/80">&ldquo;{t.quote.split(/[.,]/)[0]}.&rdquo;</span>
              <span className="label text-muted">{t.org}</span>
              <span className="text-accent">✳</span>
            </span>
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
