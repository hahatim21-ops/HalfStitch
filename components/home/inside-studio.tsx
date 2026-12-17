"use client";

import { Parallax } from "@/components/motion/parallax";
import { TextReveal } from "@/components/motion/text-reveal";
import { cn } from "@/lib/utils";

/** Looping muted video slot. Pass `src` (e.g. "/studio/floor.mp4") once real footage exists. */
export function VideoSlot({ src, poster, label }: { src?: string; poster?: string; label: string }) {
  if (src) {
    return (
      <video className="h-full w-full object-cover" src={src} poster={poster} autoPlay muted loop playsInline aria-label={label} />
    );
  }
  // animated placeholder: an embroidery hoop being stitched
  return (
    <div className="relative grid h-full w-full place-items-center bg-graphite" role="img" aria-label={`${label} (video placeholder)`}>
      <svg viewBox="0 0 200 200" className="h-3/4 w-3/4">
        <circle cx="100" cy="100" r="78" fill="#EFEBE2" opacity=".08" />
        <circle cx="100" cy="100" r="80" fill="none" stroke="#c4925f" strokeWidth="6" />
        <circle cx="100" cy="100" r="72" fill="none" stroke="#c4925f" strokeWidth="2" opacity=".6" />
        <path
          d="M60 120 Q80 60 100 100 T140 80"
          fill="none"
          stroke="#F5E400"
          strokeWidth="4"
          strokeDasharray="4 3"
          className="[animation:stitchdraw_3.2s_linear_infinite]"
          pathLength={100}
        />
        <g className="[animation:needle_0.22s_ease-in-out_infinite_alternate]">
          <line x1="140" y1="10" x2="140" y2="78" stroke="#c9cdd2" strokeWidth="2" />
          <rect x="128" y="0" width="24" height="18" rx="3" fill="#5d636b" />
        </g>
      </svg>
      <span className="label absolute bottom-4 left-4 text-bone/70">//video slot · {label}</span>
      <span className="absolute right-4 top-4 flex items-center gap-1.5 font-mono text-[10px] text-bone/70">
        <span className="size-1.5 animate-pulse rounded-full bg-red-500" /> LOOP
      </span>
    </div>
  );
}

const SLOTS = [
  { label: "screen press, 6-colour carousel", h: "h-[420px]", speed: 0.08 },
  { label: "embroidery floor", h: "h-[300px]", video: true, speed: -0.06 },
  { label: "QC table", h: "h-[340px]", speed: 0.12 },
  { label: "fabric wall, 90+ colours", h: "h-[260px]", speed: -0.04 },
  { label: "sublimation heat press", h: "h-[380px]", speed: 0.06 },
  { label: "packing, sorted by size", h: "h-[300px]", speed: -0.1 },
];

export function InsideStudio() {
  return (
    <section aria-labelledby="studio-title" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <p className="label text-muted">//inside the studio</p>
          <TextReveal as="h2" text={"Printed, stitched and\nchecked in Lower Parel."} className="font-display mt-3 text-[clamp(2.6rem,6vw,6rem)]" />
        </div>
        <p className="max-w-sm text-fg/70">Presses, embroidery heads, a long QC table and too much coffee. Come see it.</p>
      </div>
      <div className="mt-14 columns-1 gap-5 sm:columns-2 lg:columns-3 [&>*]:mb-5">
        {SLOTS.map((s, i) => (
          <figure key={i} className={cn("photo-slot relative break-inside-avoid overflow-hidden rounded-[1.5rem] border border-line", s.h)}>
            {s.video ? (
              <VideoSlot label={s.label} />
            ) : (
              <>
                {/* the "photo" layer drifts inside its frame; swap the div for next/image later */}
                <Parallax speed={Math.abs(s.speed) + 0.06} className="absolute inset-x-0 -inset-y-[14%]">
                  <div className="photo-slot grid h-full w-full place-items-center">
                    <span className="font-display text-[6rem] text-fg/[0.06]">0{i + 1}</span>
                  </div>
                </Parallax>
                <figcaption className="label absolute bottom-4 left-4 text-muted">//photo slot · {s.label}</figcaption>
              </>
            )}
          </figure>
        ))}
      </div>
    </section>
  );
}
