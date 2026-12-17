"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);

const LenisCtx = createContext<Lenis | null>(null);

/** Lenis smooth scrolling on every page, synced with GSAP ScrollTrigger. */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const pathname = usePathname();
  const first = useRef(true);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const l = new Lenis({
      lerp: reduce ? 1 : 0.11,
      smoothWheel: !reduce,
      wheelMultiplier: 1,
      anchors: { offset: -80 },
    });
    l.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => l.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    setLenis(l);
    (window as unknown as { __lenis?: Lenis }).__lenis = l;
    // keep pinned sections correct when content above them changes height
    let t: number | undefined;
    let lastH = document.body.scrollHeight;
    const ro = new ResizeObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(() => {
        const h = document.body.scrollHeight;
        if (Math.abs(h - lastH) > 4) {
          lastH = h;
          ScrollTrigger.refresh();
        }
      }, 250);
    });
    ro.observe(document.body);
    return () => {
      ro.disconnect();
      gsap.ticker.remove(tick);
      l.destroy();
    };
  }, []);

  // jump to top on route change (the page transition hides the jump)
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (window.location.hash) return;
    lenis?.scrollTo(0, { immediate: true, force: true });
    requestAnimationFrame(() => ScrollTrigger.refresh());
  }, [pathname, lenis]);

  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>;
}

export function useLenis() {
  return useContext(LenisCtx);
}

/** Scroll to an element id or y position via Lenis (falls back to native). */
export function scrollToTarget(target: string | number, offset = 0) {
  const l = (window as unknown as { __lenis?: Lenis }).__lenis;
  if (l) l.scrollTo(target as string | number, { offset, duration: 1.4 });
  else if (typeof target === "number") window.scrollTo({ top: target });
  else document.querySelector(target)?.scrollIntoView();
}
