"use client";

import { useEffect, useRef } from "react";
import { collections, productsByCollection, type Collection } from "@/content/products";
import { useStudio } from "@/components/providers/studio-provider";
import { GarmentImg } from "@/components/motion/flip-garment";

/** 2D swipe carousel used on mobile, with reduced motion, or when WebGL isn't available. */
export function ShowroomFallback({ index, onIndex }: { index: number; onIndex: (i: number) => void }) {
  const { setOpenProduct } = useStudio();
  const strip = useRef<HTMLDivElement>(null);
  const groups = collections.map((c) => ({ ...c, items: productsByCollection(c.id as Collection) }));

  useEffect(() => {
    const el = strip.current?.querySelector<HTMLElement>(`[data-group="${index}"]`);
    if (el && strip.current) strip.current.scrollTo({ left: el.offsetLeft - 16, behavior: "smooth" });
  }, [index]);

  return (
    <div className="relative h-full w-full overflow-hidden bg-studio text-ink">
      <div
        ref={strip}
        data-lenis-prevent
        className="no-scrollbar flex h-full snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-28 pt-44"
        onScroll={(e) => {
          const el = e.currentTarget;
          const groupsEls = Array.from(el.querySelectorAll<HTMLElement>("[data-group]"));
          let best = 0;
          groupsEls.forEach((g, i) => {
            if (g.offsetLeft - 40 <= el.scrollLeft) best = i;
          });
          if (best !== index) onIndex(best);
        }}
      >
        {groups.map((g, gi) => (
          <div key={g.id} data-group={gi} className="flex shrink-0 gap-4">
            <div className="flex w-[62vw] max-w-[280px] shrink-0 snap-start flex-col justify-end pb-10">
              <p className="font-mono text-xs">//{g.label.toLowerCase()}</p>
              <p className="font-display text-[3.4rem] leading-[0.85] text-ink/20">
                {g.words[0]} /<br />
                {g.words[1]}
              </p>
              <p className="mt-2 text-sm text-ink/70">{g.title}</p>
            </div>
            {g.items.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setOpenProduct(p)}
                className="flex w-[62vw] max-w-[280px] shrink-0 snap-start flex-col items-center justify-center gap-3 rounded-3xl"
              >
                <span className="relative block w-full">
                  <span className="absolute inset-x-6 top-0 h-[3px] rounded bg-gradient-to-b from-white to-[#8a9098]" />
                  <GarmentImg art={{ kind: p.kind, color: p.color, accent: p.accent }} src={p.image} alt={p.name} className="mx-auto mt-2 h-[44svh] w-full" />
                </span>
                <span className="pill-yellow">{p.label}</span>
                <span className="font-mono text-[11px] text-ink/60">from {p.tag} · tap to lift</span>
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
