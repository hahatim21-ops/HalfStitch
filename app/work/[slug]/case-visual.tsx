"use client";

import type { CaseStudy } from "@/content/caseStudies";
import { FlipGarment } from "@/components/motion/flip-garment";
import { Parallax } from "@/components/motion/parallax";
import { shade } from "@/lib/garment-svg";

export function CaseVisual({ c }: { c: CaseStudy }) {
  return (
    <div
      className="group relative aspect-[16/9] overflow-hidden rounded-[2rem]"
      style={{ background: `radial-gradient(120% 90% at 70% 30%, ${shade(c.color, -0.25)}, ${shade(c.color, -0.62)})` }}
    >
      <Parallax speed={0.1} className="absolute inset-0">
        <FlipGarment art={{ kind: c.kind, color: c.color, accent: c.accent }} alt={`${c.client} garment`} className="mx-auto h-full w-1/2 py-10" />
      </Parallax>
      <span className="label absolute left-5 top-5 rounded-full bg-ink/70 px-2.5 py-1 text-bone">//photo slot · hover to flip</span>
    </div>
  );
}
