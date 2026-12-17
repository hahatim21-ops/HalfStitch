"use client";

/**
 * Product Rail — garments hang side-on from hangers on a clothing rail.
 *
 *  • hover / focus / tap turns a piece to face you (perspective rotateY) and pushes neighbours aside
 *  • 1-D hanger physics: drag a hanger and it shoves its neighbours; released pieces swing and settle
 *  • click / Enter / second tap lifts the piece off the rail into the shared detail modal (layoutId)
 *  • keyboard: roving tabindex, ← → Home End Enter; autoplay pauses on interaction
 *  • prefers-reduced-motion: no swing, no autoplay, instant turns
 *
 * Our own implementation inspired by the MIT "Product Rail Gallery" on 21st.dev (see docs/references.md).
 */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { Product } from "@/content/products";
import { useStudio } from "@/components/providers/studio-provider";
import { garmentDataUrl } from "@/lib/garment-svg";
import { cn, clamp } from "@/lib/utils";

const SIDE_ANGLE = 72; // degrees a garment is turned when hanging side-on
const ASPECT = 200 / 240; // garment art width / height

interface Props {
  items: Product[];
  autoplay?: boolean;
  interval?: number;
  /** max garment height in px */
  maxHeight?: number;
  className?: string;
  /** label shown under the facing piece */
  showLabels?: boolean;
  /** called whenever the facing piece changes */
  onActiveChange?: (p: Product | null) => void;
  ariaLabel?: string;
}

export function ProductRail({
  items,
  autoplay = true,
  interval = 3400,
  maxHeight = 420,
  className,
  showLabels = true,
  onActiveChange,
  ariaLabel = "Clothing rail",
}: Props) {
  const reduce = useReducedMotion();
  const { openProduct, setOpenProduct } = useStudio();
  const n = items.length;

  const wrapRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const swingRefs = useRef<(HTMLDivElement | null)[]>([]);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const [size, setSize] = useState({ cw: 1200, H: maxHeight });
  const [active, setActiveState] = useState<number | null>(Math.floor(n / 2));
  const activeRef = useRef<number | null>(Math.floor(n / 2));
  const [focusIdx, setFocusIdx] = useState(Math.floor(n / 2));
  const engaged = useRef(false); // hovered / focused / dragging → pause autoplay
  const [inView, setInView] = useState(true);

  // physics state
  const sim = useRef({
    x: new Array(n).fill(0) as number[],
    v: new Array(n).fill(0) as number[],
    pv: new Array(n).fill(0) as number[],
    w: new Array(n).fill(0) as number[],
    ang: new Array(n).fill(0) as number[],
    av: new Array(n).fill(0) as number[],
    off: 0,
    drag: -1,
    dragX: 0,
    grabOffset: 0,
    startX: 0,
    moved: false,
    pointerType: "mouse",
    init: false,
  });

  const setActive = useCallback(
    (i: number | null) => {
      activeRef.current = i;
      setActiveState(i);
    },
    [],
  );

  useEffect(() => {
    onActiveChange?.(active === null ? null : items[active]);
  }, [active, items, onActiveChange]);

  // measure
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const cw = el.clientWidth;
      const H = clamp(cw * 0.3, 210, maxHeight);
      setSize({ cw, H });
    });
    ro.observe(el);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.05 });
    io.observe(el);
    return () => {
      ro.disconnect();
      io.disconnect();
    };
  }, [maxHeight]);

  const Wf = size.H * ASPECT; // facing width
  const slot = Math.max(38, Wf * 0.27); // side-on slot width
  const gap = Math.max(4, Wf * 0.025);
  const railY = 26;
  const hangerW = Wf * 0.9;
  const hangerH = hangerW * 0.3;
  const garmentTop = railY - hangerH * 0.1 + hangerH - size.H * 0.105;
  const totalH = garmentTop + size.H + (showLabels ? 64 : 24);

  // physics loop
  useEffect(() => {
    let raf = 0;
    const s = sim.current;
    const step = () => {
      raf = requestAnimationFrame(step);
      if (!inView) return;
      const act = activeRef.current;
      const cw = size.cw;
      // animate widths
      for (let i = 0; i < n; i++) {
        const tw = i === act ? Wf : slot;
        s.w[i] = s.init && !reduce ? s.w[i] + (tw - s.w[i]) * 0.14 : tw;
      }
      // home positions
      let cursor = 0;
      const home: number[] = [];
      for (let i = 0; i < n; i++) {
        home[i] = cursor + s.w[i] / 2;
        cursor += s.w[i] + gap;
      }
      const total = cursor - gap;
      const pad = 16;
      let offTarget: number;
      if (total <= cw - pad * 2) offTarget = (cw - total) / 2;
      else {
        const focus = act ?? Math.floor(n / 2);
        offTarget = clamp(cw / 2 - home[focus], cw - total - pad, pad);
      }
      s.off = s.init && !reduce ? s.off + (offTarget - s.off) * 0.1 : offTarget;

      for (let i = 0; i < n; i++) {
        s.pv[i] = s.v[i];
        if (i === s.drag) {
          const nx = clamp(s.dragX, -slot, cw + slot);
          s.v[i] = nx - s.x[i];
          s.x[i] = nx;
        } else {
          const T = home[i] + s.off;
          if (!s.init || reduce) {
            s.x[i] = T;
            s.v[i] = 0;
          } else {
            s.v[i] += (T - s.x[i]) * 0.05;
            s.v[i] *= 0.8;
            s.x[i] += s.v[i];
          }
        }
      }
      // collision: neighbours can't pass through each other (dragging shoves them)
      const minD = (a: number, b: number) => ((s.w[a] + s.w[b]) / 2) * 0.82;
      const d = s.drag;
      for (let pass = 0; pass < 2; pass++) {
        const from = d >= 0 ? d : 0;
        for (let i = from + 1; i < n; i++) {
          const m = s.x[i - 1] + minD(i - 1, i);
          if (s.x[i] < m) {
            s.v[i] += (m - s.x[i]) * 0.5;
            s.x[i] = m;
          }
        }
        for (let i = (d >= 0 ? d : n - 1) - 1; i >= 0; i--) {
          const m = s.x[i + 1] - minD(i, i + 1);
          if (s.x[i] > m) {
            s.v[i] += (m - s.x[i]) * 0.5;
            s.x[i] = m;
          }
        }
      }
      // swing (pendulum on the hook, driven by horizontal acceleration)
      for (let i = 0; i < n; i++) {
        if (reduce) {
          s.ang[i] = 0;
          continue;
        }
        const acc = s.v[i] - s.pv[i];
        s.av[i] += -s.ang[i] * 0.06 - acc * 0.55;
        s.av[i] *= 0.88;
        s.ang[i] = clamp(s.ang[i] + s.av[i], -16, 16);
      }
      s.init = true;
      // write to DOM
      for (let i = 0; i < n; i++) {
        const el = itemRefs.current[i];
        if (el) el.style.transform = `translate3d(${s.x[i] - Wf / 2}px,0,0)`;
        const sw = swingRefs.current[i];
        if (sw) sw.style.transform = `rotate(${s.ang[i].toFixed(2)}deg)`;
      }
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [n, Wf, slot, gap, size.cw, reduce, inView]);

  // autoplay
  useEffect(() => {
    if (!autoplay || reduce || !inView || openProduct) return;
    const id = window.setInterval(() => {
      if (engaged.current) return;
      const cur = activeRef.current ?? -1;
      const next = (cur + 1) % n;
      setActive(next);
      setFocusIdx(next);
      // a little nudge so the turn reads as physical
      sim.current.av[next] += 1.5;
    }, interval);
    return () => window.clearInterval(id);
  }, [autoplay, reduce, inView, interval, n, openProduct, setActive]);

  const lift = (i: number) => {
    setActive(i);
    setOpenProduct(items[i]);
  };

  // pointer handling
  const onPointerDown = (i: number) => (e: React.PointerEvent) => {
    if (e.button !== 0) return;
    const s = sim.current;
    const rect = wrapRef.current!.getBoundingClientRect();
    s.drag = -1;
    s.startX = e.clientX;
    s.grabOffset = e.clientX - rect.left - s.x[i];
    s.dragX = s.x[i];
    s.moved = false;
    s.pointerType = e.pointerType;
    const target = e.currentTarget as HTMLElement;
    target.setPointerCapture(e.pointerId);
    engaged.current = true;
    const move = (ev: PointerEvent) => {
      const dx = ev.clientX - s.startX;
      if (!s.moved && Math.abs(dx) > 6) {
        s.moved = true;
        s.drag = i;
      }
      if (s.drag === i) s.dragX = ev.clientX - rect.left - s.grabOffset;
    };
    const up = () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerup", up);
      target.removeEventListener("pointercancel", up);
      const wasDrag = s.moved;
      s.drag = -1;
      if (!wasDrag) {
        if (s.pointerType === "mouse") lift(i);
        else if (activeRef.current === i) lift(i);
        else {
          setActive(i);
          setFocusIdx(i);
          s.av[i] += 4;
        }
      }
      if (s.pointerType !== "mouse") engaged.current = false;
    };
    target.addEventListener("pointermove", move);
    target.addEventListener("pointerup", up);
    target.addEventListener("pointercancel", up);
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    let next = focusIdx;
    if (e.key === "ArrowRight") next = Math.min(n - 1, focusIdx + 1);
    else if (e.key === "ArrowLeft") next = Math.max(0, focusIdx - 1);
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = n - 1;
    else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      lift(focusIdx);
      return;
    } else return;
    e.preventDefault();
    setFocusIdx(next);
    setActive(next);
    sim.current.av[next] += next > focusIdx ? -3 : 3;
    btnRefs.current[next]?.focus();
  };

  const urls = useMemo(
    () => items.map((p) => p.image ?? garmentDataUrl({ kind: p.kind, color: p.color, accent: p.accent, view: "front" })),
    [items],
  );

  return (
    <div
      ref={wrapRef}
      className={cn("relative w-full select-none touch-pan-y", className)}
      style={{ height: totalH }}
      role="group"
      aria-roledescription="clothing rail"
      aria-label={ariaLabel}
      onPointerEnter={(e) => e.pointerType === "mouse" && (engaged.current = true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && (engaged.current = false)}
      onKeyDown={onKeyDown}
    >
      {/* the rail itself */}
      <div aria-hidden className="absolute inset-x-0" style={{ top: railY - 3 }}>
        <div className="mx-2 h-[6px] rounded-full bg-[linear-gradient(180deg,#f4f6f8_0%,#9aa1a9_45%,#5d636b_60%,#c9cdd2_100%)] shadow-[0_6px_14px_rgba(0,0,0,0.35)]" />
        <div className="absolute -top-5 left-1 h-6 w-[3px] rounded bg-[#8a9098]" />
        <div className="absolute -top-5 right-1 h-6 w-[3px] rounded bg-[#8a9098]" />
      </div>

      {items.map((p, i) => {
        const isActive = active === i;
        const lifted = openProduct?.id === p.id;
        return (
          <div
            key={p.id}
            ref={(el) => {
              itemRefs.current[i] = el;
            }}
            className="absolute left-0 top-0 will-change-transform"
            style={{ width: Wf, zIndex: isActive ? 50 : 40 - Math.abs((active ?? n / 2) - i) }}
          >
            <div
              ref={(el) => {
                swingRefs.current[i] = el;
              }}
              className="relative"
              style={{ transformOrigin: `50% ${railY}px` }}
            >
              <button
                ref={(el) => {
                  btnRefs.current[i] = el;
                }}
                type="button"
                tabIndex={i === focusIdx ? 0 : -1}
                aria-label={`${p.name}, from ${p.tag}. Press Enter to lift it off the rail and see the back.`}
                aria-pressed={isActive}
                data-cursor={isActive ? "LIFT" : "DRAG"}
                className="group relative block w-full cursor-grab touch-pan-y rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-accent active:cursor-grabbing"
                style={{ height: garmentTop + size.H, perspective: 1100 }}
                onPointerDown={onPointerDown(i)}
                onMouseEnter={() => {
                  if (sim.current.drag >= 0) return;
                  if (activeRef.current !== i) sim.current.av[i] += (activeRef.current ?? 0) < i ? 1.2 : -1.2;
                  setActive(i);
                  setFocusIdx(i);
                }}
                onFocus={() => {
                  engaged.current = true;
                  setActive(i);
                  setFocusIdx(i);
                }}
                onBlur={() => (engaged.current = false)}
              >
                <div
                  className="absolute inset-0 transition-[transform,filter] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
                  style={{
                    transform: `rotateY(${isActive ? 0 : SIDE_ANGLE}deg)`,
                    transformStyle: "preserve-3d",
                    filter: isActive ? "brightness(1)" : "brightness(0.82) saturate(0.9)",
                  }}
                >
                  {/* garment */}
                  {!lifted && (
                    <motion.img
                      layoutId={`garment-${p.id}`}
                      src={urls[i]}
                      alt=""
                      draggable={false}
                      className="pointer-events-none absolute left-0 w-full drop-shadow-[0_22px_24px_rgba(0,0,0,0.35)]"
                      style={{ top: garmentTop, height: size.H }}
                    />
                  )}
                  {/* hanger */}
                  <svg
                    aria-hidden
                    viewBox="0 0 200 60"
                    className="pointer-events-none absolute left-1/2 -translate-x-1/2"
                    style={{ top: railY - hangerH * 0.1, width: hangerW, height: hangerH }}
                  >
                    <path d="M100 40 L100 24 Q100 6 111 6 Q122 6 122 15" fill="none" stroke="#b9bec4" strokeWidth="3.2" strokeLinecap="round" />
                    <path d="M14 57 Q100 26 186 57" fill="none" stroke="#7a5532" strokeWidth="9" strokeLinecap="round" />
                    <path d="M14 55 Q100 24 186 55" fill="none" stroke="#c4925f" strokeWidth="5" strokeLinecap="round" />
                    <rect x="95" y="34" width="10" height="9" rx="2" fill="#8a5f38" />
                  </svg>
                </div>
                {/* price tag dangling off the hook */}
                <div
                  aria-hidden
                  className={cn(
                    "pointer-events-none absolute left-1/2 origin-top-left rounded-[3px] border border-black/10 bg-[#f3efe6] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-ink shadow-sm transition-opacity duration-500",
                    isActive ? "opacity-100" : "opacity-80",
                  )}
                  style={{ top: railY + 8, transform: `translateX(${Math.min(22, Wf * 0.08)}px) rotate(-14deg)` }}
                >
                  {p.tag}
                </div>
              </button>
            </div>

            {showLabels && (
              <div
                aria-hidden={!isActive}
                className={cn(
                  "pointer-events-none absolute left-1/2 flex -translate-x-1/2 flex-col items-center gap-1 whitespace-nowrap transition-all duration-500",
                  isActive ? "translate-y-0 opacity-100" : "translate-y-2 opacity-0",
                )}
                style={{ top: garmentTop + size.H + 10 }}
              >
                <span className="pill-yellow">{p.label}</span>
                <span className="label text-muted">{size.cw < 640 ? "tap again to lift" : "click to lift · drag to slide"}</span>
              </div>
            )}
          </div>
        );
      })}

      <p className="sr-only" aria-live="polite">
        {active !== null ? `${items[active].name}, ${items[active].tag}` : ""}
      </p>
    </div>
  );
}
