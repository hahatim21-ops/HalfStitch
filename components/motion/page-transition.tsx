"use client";

import { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import { useAnimate } from "motion/react";

/**
 * Fabric-swatch wipe between routes: a solid yellow panel with a stitched edge sweeps across,
 * the route changes underneath, then it sweeps away. Intercepts internal <a> clicks
 * (including next/link) in the capture phase. Disabled under prefers-reduced-motion.
 */
export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [scope, animate] = useAnimate();
  const state = useRef<"idle" | "covering" | "covered">("idle");
  const pending = useRef<string | null>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as HTMLElement)?.closest?.("a");
      if (!a || a.target === "_blank" || a.hasAttribute("download") || a.dataset.noTransition !== undefined) return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(a.href, window.location.href);
      if (url.origin !== window.location.origin) return;
      if (url.pathname === window.location.pathname) return; // same page (maybe a hash) — let it be
      e.preventDefault();
      e.stopPropagation();
      if (state.current !== "idle") return;
      state.current = "covering";
      pending.current = url.pathname;
      const el = scope.current as HTMLElement;
      el.style.visibility = "visible";
      animate(el, { x: ["-101%", "0%"] }, { duration: 0.5, ease: [0.76, 0, 0.24, 1] }).then(() => {
        state.current = "covered";
        router.push(url.pathname + url.search + url.hash);
      });
      // safety: never leave the panel stuck
      window.setTimeout(() => reveal(), 4000);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const reveal = () => {
    if (state.current === "idle") return;
    const el = scope.current as HTMLElement | null;
    if (!el) return;
    state.current = "idle";
    animate(el, { x: ["0%", "101%"] }, { duration: 0.55, ease: [0.76, 0, 0.24, 1], delay: 0.08 }).then(() => {
      el.style.visibility = "hidden";
    });
  };

  useEffect(() => {
    if (state.current === "covered" || state.current === "covering") {
      // wait a frame so the new page has painted under the panel
      const id = requestAnimationFrame(() => requestAnimationFrame(reveal));
      return () => cancelAnimationFrame(id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <div
      ref={scope}
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[180] bg-signal"
      style={{ transform: "translateX(-101%)", visibility: "hidden" }}
    >
      {/* stitched leading + trailing edges */}
      <div className="absolute inset-y-0 right-5 w-[2px] text-ink [background-image:repeating-linear-gradient(180deg,currentColor_0_10px,transparent_10px_17px)]" />
      <div className="absolute inset-y-0 left-5 w-[2px] text-ink/40 [background-image:repeating-linear-gradient(180deg,currentColor_0_10px,transparent_10px_17px)]" />
      <div className="absolute inset-y-0 -right-3 w-3 [background:radial-gradient(circle_at_0_50%,#F5E400_5px,transparent_5.5px)_0_0/12px_14px_repeat-y]" />
      <div className="absolute inset-0 grid place-items-center">
        <span className="font-display text-[12vw] text-ink/90">HS</span>
      </div>
      <span className="label absolute bottom-6 left-8 text-ink">//stitching the next page</span>
    </div>
  );
}
