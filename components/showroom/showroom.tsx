"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { collections, productsByCollection } from "@/content/products";
import { useStudio } from "@/components/providers/studio-provider";
import { useLenis } from "@/components/providers/smooth-scroll";
import { ShowroomFallback } from "./showroom-fallback";
import { cn } from "@/lib/utils";

const ShowroomScene = dynamic(() => import("./showroom-scene"), {
  ssr: false,
  loading: () => (
    <div className="grid h-full w-full place-items-center bg-[#b7bcc2]">
      <span className="font-mono text-xs text-ink/60">//rolling out the racks…</span>
    </div>
  ),
});

function canUse3D() {
  if (typeof window === "undefined") return false;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  if (window.innerWidth < 768) return false;
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

function useStageMode() {
  const [mode, setMode] = useState<"pending" | "3d" | "2d">("pending");
  useEffect(() => {
    setMode(canUse3D() ? "3d" : "2d");
    const onResize = () => setMode(canUse3D() ? "3d" : "2d");
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return mode;
}

/** Overlay UI + scene/fallback. Controlled by `index`. */
function Stage({
  index,
  setIndex,
  fullscreen,
  mode,
}: {
  index: number;
  setIndex: (i: number) => void;
  fullscreen?: boolean;
  mode: "pending" | "3d" | "2d";
}) {
  const [near, setNear] = useState(false);
  const [menu, setMenu] = useState(false);
  const blurRef = useRef<SVGFEGaussianBlurElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const { quote, setOpenProduct } = useStudio();

  // only mount the WebGL scene once we're within a viewport of it
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // the camera moves away from whatever was hovered without a pointerout, so reset the cursor label
  useEffect(() => {
    root.current?.querySelector("[data-blur-target]")?.querySelectorAll("[data-cursor]").forEach((el) => el.removeAttribute("data-cursor"));
  }, [index]);

  const col = collections[index];
  const items = productsByCollection(col.id);

  return (
    <div
      ref={root}
      className="relative h-full w-full overflow-hidden bg-[#b7bcc2] text-ink"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") setIndex(Math.min(2, index + 1));
        if (e.key === "ArrowLeft") setIndex(Math.max(0, index - 1));
      }}
    >
      <svg width="0" height="0" className="absolute" aria-hidden>
        <filter id="hs-motion-blur" x="-5%" y="0" width="110%" height="100%">
          <feGaussianBlur ref={blurRef} stdDeviation="0 0" />
        </filter>
      </svg>

      <div className="absolute inset-0" data-blur-target>
        {mode === "3d" && near && <ShowroomScene index={index} blurRef={blurRef} />}
        {mode === "2d" && <ShowroomFallback index={index} onIndex={setIndex} />}
      </div>

      {/* top-left title */}
      <div className="pointer-events-none absolute left-5 top-28 sm:left-8 sm:top-20 lg:top-24">
        <p className="font-mono text-xs text-ink/60">//showroom · rack 0{index + 1}</p>
        <AnimatePresence mode="wait">
          <motion.h2
            key={col.id}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="font-display mt-1 text-4xl sm:text-5xl"
          >
            {col.title}
          </motion.h2>
        </AnimatePresence>
        <p className="mt-1 hidden font-mono text-[11px] text-ink/60 md:block">hover a piece · click to lift it · ← → to change racks</p>
      </div>

      {/* top-right minimal nav */}
      <nav aria-label="Showroom" className="absolute right-5 top-20 flex items-center gap-4 font-mono text-xs sm:right-8 lg:top-24">
        <button
          type="button"
          onClick={() => setIndex(Math.max(0, index - 1))}
          disabled={index === 0}
          className="transition-opacity hover:underline disabled:opacity-30"
        >
          ← back
        </button>
        <div className="relative">
          <button type="button" aria-expanded={menu} onClick={() => setMenu((m) => !m)} className="hover:underline">
            menu
          </button>
          <AnimatePresence>
            {menu && (
              <motion.ul
                initial={{ opacity: 0, y: -6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="absolute right-0 top-6 z-10 w-56 rounded-xl bg-ink p-2 text-bone shadow-xl"
              >
                {collections.map((c, i) => (
                  <li key={c.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setIndex(i);
                        setMenu(false);
                      }}
                      className={cn("w-full rounded-lg px-3 py-2 text-left hover:bg-white/10", i === index && "text-signal")}
                    >
                      {c.title}
                    </button>
                  </li>
                ))}
                {!fullscreen && (
                  <li>
                    <Link href="/showroom" className="block rounded-lg px-3 py-2 hover:bg-white/10">
                      open full-screen ↗
                    </Link>
                  </li>
                )}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>
        <Link href="/#quote" className="font-bold hover:underline" data-no-transition={fullscreen ? undefined : ""}>
          //quote ({quote.length})
        </Link>
      </nav>

      {/* accessible list of the pieces on the current rack */}
      <ul className="sr-only">
        {items.map((p) => (
          <li key={p.id}>
            <button
              type="button"
              onClick={() => setOpenProduct(p)}
              className="focus:not-sr-only focus:absolute focus:left-5 focus:top-40 focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:font-mono focus:text-xs"
            >
              View {p.name}
            </button>
          </li>
        ))}
      </ul>

      {/* bottom segmented switcher */}
      <div className="absolute inset-x-0 bottom-6 flex justify-center px-4 sm:bottom-8">
        <div role="tablist" aria-label="Collections" className="flex w-full max-w-md items-stretch bg-ink p-1 font-mono text-xs">
          {collections.map((c, i) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={i === index}
              type="button"
              onClick={() => setIndex(i)}
              className={cn("relative flex-1 py-2 uppercase transition-colors", i === index ? "text-ink" : "text-bone/70 hover:text-bone")}
            >
              {i === index && (
                <motion.span layoutId="showroom-pill" className="absolute inset-0 bg-signal" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
              )}
              <span className="relative">{c.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Home-page section: pinned for three screens; scroll moves between racks. */
export function ShowroomSection() {
  const ref = useRef<HTMLElement>(null);
  const mode = useStageMode();
  const [index, setIndexState] = useState(0);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (mode !== "3d") return;
    const i = Math.min(2, Math.max(0, Math.floor(p * 3)));
    setIndexState((cur) => (cur === i ? cur : i));
  });

  const setIndex = (i: number) => {
    const el = ref.current;
    if (!el || mode !== "3d") return setIndexState(i);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    const y = top + span * ((i + 0.5) / 3);
    if (lenis) lenis.scrollTo(y, { duration: 1.2 });
    else window.scrollTo({ top: y });
    setIndexState(i);
  };

  return (
    <section ref={ref} id="showroom" aria-label="The Showroom" className={cn("relative", mode === "3d" ? "h-[300vh]" : "h-[100svh]")}>
      <div className="sticky top-0 h-[100svh]">
        <Stage index={index} setIndex={setIndex} mode={mode} />
      </div>
    </section>
  );
}

/** Full-screen /showroom page. */
export function ShowroomFull() {
  const [index, setIndex] = useState(0);
  const mode = useStageMode();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.target as HTMLElement)?.closest("input,textarea,[role=dialog]")) return;
      if (e.key === "ArrowRight") setIndex((i) => Math.min(2, i + 1));
      if (e.key === "ArrowLeft") setIndex((i) => Math.max(0, i - 1));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <div className="h-[100svh]">
      <Stage index={index} setIndex={setIndex} fullscreen mode={mode} />
    </div>
  );
}
