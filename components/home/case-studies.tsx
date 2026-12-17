"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy } from "@/content/caseStudies";
import { GarmentImg } from "@/components/motion/flip-garment";
import { shade } from "@/lib/garment-svg";
import { TextReveal } from "@/components/motion/text-reveal";

export function CaseCard({ c, className = "" }: { c: CaseStudy; className?: string }) {
  return (
    <article className={`group flex shrink-0 flex-col ${className}`}>
      <div
        className="relative aspect-[4/3] overflow-hidden rounded-[1.75rem]"
        style={{ background: `radial-gradient(120% 90% at 70% 30%, ${shade(c.color, -0.25)}, ${shade(c.color, -0.62)})` }}
      >
        <span
          aria-hidden
          className="outline-type absolute -left-2 bottom-0 text-[7rem] sm:text-[9rem]"
          style={{ WebkitTextStrokeColor: `${c.accent}33` }}
        >
          {c.client.split(" ")[0]}
        </span>
        <GarmentImg
          art={{ kind: c.kind, color: c.color, accent: c.accent, view: "back" }}
          alt=""
          className="absolute right-[8%] top-[10%] h-[80%] w-[55%] drop-shadow-[0_30px_30px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-2 group-hover:rotate-2"
        />
        <span className="label absolute left-5 top-5 rounded-full bg-ink/70 px-2.5 py-1 text-bone">//photo slot · {c.category.toLowerCase()}</span>
      </div>
      <div className="mt-5 flex items-start justify-between gap-6">
        <div>
          <p className="label text-muted">//{c.client.toLowerCase()}</p>
          <h3 className="font-display mt-1 text-3xl sm:text-4xl">{c.title}</h3>
        </div>
      </div>
      <dl className="mt-4 grid grid-cols-3 gap-2 border-t border-line pt-4">
        {c.stats.map((s) => (
          <div key={s.label}>
            <dt className="sr-only">{s.label}</dt>
            <dd className="font-display text-3xl text-accent">{s.value}</dd>
            <p className="label text-muted">{s.label}</p>
          </div>
        ))}
      </dl>
      <Link href={`/work/${c.slug}`} className="mt-5 inline-flex items-center gap-2 self-start text-sm font-semibold hover:text-accent">
        Read the story <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
      </Link>
    </article>
  );
}

export function CaseStudies() {
  const wrap = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [limit, setLimit] = useState(0);

  useEffect(() => {
    const calc = () => {
      if (!wrap.current || !track.current) return;
      setLimit(Math.max(0, track.current.scrollWidth - wrap.current.clientWidth));
    };
    calc();
    const ro = new ResizeObserver(calc);
    if (wrap.current) ro.observe(wrap.current);
    return () => ro.disconnect();
  }, []);

  return (
    <section aria-labelledby="work-title" className="py-24 sm:py-32">
      <div className="mx-auto flex max-w-[1440px] flex-wrap items-end justify-between gap-6 px-5 sm:px-8 lg:px-10">
        <div>
          <p className="label text-muted">//our work</p>
          <TextReveal as="h2" text={"Proof, in\nboxes shipped."} className="font-display mt-3 text-[clamp(3rem,7vw,7rem)]" />
        </div>
        <div className="flex flex-col items-end gap-3">
          <p className="label text-muted">(placeholder projects) · drag →</p>
          <Link href="/work" className="rounded-full border border-line px-5 py-2.5 text-sm hover:border-accent hover:text-accent">
            All work
          </Link>
        </div>
      </div>
      <div ref={wrap} className="mt-12 overflow-hidden px-5 sm:px-8 lg:px-10" data-cursor="DRAG">
        <motion.div
          ref={track}
          drag="x"
          dragConstraints={{ left: -limit, right: 0 }}
          dragElastic={0.08}
          dragTransition={{ bounceStiffness: 300, bounceDamping: 30 }}
          className="flex w-max cursor-grab gap-6 active:cursor-grabbing"
        >
          {caseStudies.slice(0, 3).map((c) => (
            <CaseCard key={c.slug} c={c} className="w-[82vw] sm:w-[560px] lg:w-[640px]" />
          ))}
          <div className="flex w-[60vw] shrink-0 items-center justify-center sm:w-[320px]">
            <Link href="/work" className="font-display text-5xl text-muted underline-offset-8 hover:text-accent hover:underline">
              More work →
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
