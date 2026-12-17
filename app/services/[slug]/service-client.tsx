"use client";

import { ProductRail } from "@/components/rail/product-rail";
import type { Product } from "@/content/products";
import { FlipGarment } from "@/components/motion/flip-garment";
import { Parallax } from "@/components/motion/parallax";
import type { GarmentKind } from "@/lib/garment-svg";
import { shade } from "@/lib/garment-svg";

export function ServiceRail({ products }: { products: Product[] }) {
  return (
    <div className="mx-auto max-w-[1100px]">
      <ProductRail items={products} maxHeight={380} interval={2800} ariaLabel="Pieces in this service" />
    </div>
  );
}

/** Gallery placeholders: swap for next/image with real shoot photos later. */
export function ServiceGallery({ kind, color, accent, backColor }: { kind: GarmentKind; color: string; accent?: string; backColor?: string }) {
  const tiles = [
    { c: color, bg: shade(color, -0.55), span: "sm:col-span-2 sm:row-span-2", label: "hero shot" },
    { c: backColor ?? color, bg: shade(backColor ?? color, -0.5), span: "", label: "detail · print" },
    { c: color, bg: "#C9CDD2", span: "", label: "on body" },
    { c: backColor ?? color, bg: shade(backColor ?? color, -0.3), span: "sm:col-span-2", label: "team photo" },
  ];
  return (
    <ul className="mt-8 grid auto-rows-[220px] grid-cols-1 gap-4 sm:grid-cols-4">
      {tiles.map((t, i) => (
        <li key={i} className={`group relative overflow-hidden rounded-2xl ${t.span}`} style={{ background: t.bg }}>
          <Parallax speed={0.08} className="absolute inset-0">
            <FlipGarment art={{ kind, color: t.c, accent }} alt="" className="mx-auto h-full w-2/3 py-6" />
          </Parallax>
          <span className="label absolute bottom-3 left-3 rounded-full bg-ink/70 px-2 py-0.5 text-bone">//photo slot · {t.label}</span>
        </li>
      ))}
    </ul>
  );
}
