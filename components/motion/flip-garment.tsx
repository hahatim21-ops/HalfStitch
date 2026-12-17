"use client";

import { useMemo } from "react";
import { garmentDataUrl, type GarmentArtOptions } from "@/lib/garment-svg";
import { cn } from "@/lib/utils";

/**
 * Garment image that flips front→back with a quick 3D turn when its `group` ancestor is hovered
 * (or focused). Pass real photo URLs via `front`/`back` to override the illustration.
 */
export function FlipGarment({
  art,
  front,
  back,
  alt,
  className,
}: {
  art: GarmentArtOptions;
  front?: string;
  back?: string;
  alt: string;
  className?: string;
}) {
  const f = useMemo(() => front ?? garmentDataUrl({ ...art, view: "front" }), [art, front]);
  const b = useMemo(() => back ?? garmentDataUrl({ ...art, view: "back" }), [art, back]);
  return (
    <div className={cn("relative [perspective:900px]", className)}>
      <div className="relative h-full w-full transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] [transform-style:preserve-3d] group-hover:[transform:rotateY(180deg)] group-focus-visible:[transform:rotateY(180deg)] motion-reduce:transition-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={f} alt={alt} className="absolute inset-0 h-full w-full object-contain [backface-visibility:hidden]" draggable={false} />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={b}
          alt=""
          aria-hidden
          className="absolute inset-0 h-full w-full object-contain [backface-visibility:hidden] [transform:rotateY(180deg)]"
          draggable={false}
        />
      </div>
    </div>
  );
}

/** Static garment illustration. */
export function GarmentImg({ art, src, alt, className }: { art: GarmentArtOptions; src?: string; alt: string; className?: string }) {
  const url = useMemo(() => src ?? garmentDataUrl(art), [art, src]);
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt={alt} className={cn("object-contain", className)} draggable={false} />;
}
