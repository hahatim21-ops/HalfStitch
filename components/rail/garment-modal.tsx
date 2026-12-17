"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Plus, X } from "lucide-react";
import Link from "next/link";
import { useStudio } from "@/components/providers/studio-provider";
import { useLenis } from "@/components/providers/smooth-scroll";
import { garmentDataUrl } from "@/lib/garment-svg";
import { cn } from "@/lib/utils";

/**
 * The detail view a garment is "lifted" into, shared by the hero rail, the 3D showroom and
 * service pages. Accessible modal: focus trap, Escape to close, focus returns to the trigger.
 */
export function GarmentModal() {
  const { openProduct: p, setOpenProduct, addToQuote, quote } = useStudio();
  const lenis = useLenis();
  const [view, setView] = useState<"front" | "back">("front");
  const dialogRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!p) return;
    returnFocus.current = document.activeElement as HTMLElement;
    setView("front");
    lenis?.stop();
    const t = setTimeout(() => dialogRef.current?.querySelector<HTMLElement>("[data-autofocus]")?.focus(), 60);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenProduct(null);
      if (e.key === "Tab" && dialogRef.current) {
        const f = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>("button, a[href], [tabindex]:not([tabindex='-1'])"),
        ).filter((el) => !el.hasAttribute("disabled"));
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      lenis?.start();
      returnFocus.current?.focus?.({ preventScroll: true });
    };
  }, [p, lenis, setOpenProduct]);

  const front = useMemo(() => (p ? p.image ?? garmentDataUrl({ kind: p.kind, color: p.color, accent: p.accent, view: "front" }) : ""), [p]);
  const back = useMemo(() => (p ? p.backImage ?? garmentDataUrl({ kind: p.kind, color: p.color, accent: p.accent, view: "back" }) : ""), [p]);
  const added = p ? quote.includes(p.id) : false;

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          key="garment-modal"
          className="fixed inset-0 z-[160] flex items-end justify-center p-0 sm:items-center sm:p-6"
          initial={{ opacity: 1 }}
          exit={{ opacity: 1 }}
        >
          <motion.button
            type="button"
            aria-label="Close"
            tabIndex={-1}
            className="absolute inset-0 bg-ink/70 backdrop-blur-md"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenProduct(null)}
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="garment-title"
            data-lenis-prevent
            className="relative grid max-h-[92svh] w-full max-w-5xl grid-cols-1 overflow-y-auto rounded-t-3xl bg-surface text-fg shadow-2xl sm:rounded-3xl md:grid-cols-[1.1fr_1fr]"
          >
            {/* image side */}
            <div className="relative flex min-h-[340px] items-center justify-center overflow-hidden bg-studio/90 p-6 md:min-h-[560px]">
              <span aria-hidden className="outline-type absolute inset-x-0 top-6 text-center text-[7rem] [-webkit-text-stroke-color:rgba(11,11,12,0.12)]">
                {view}
              </span>
              <div className="relative h-[300px] w-[250px] sm:h-[420px] sm:w-[350px] [perspective:1000px]">
                <motion.div
                  className="relative h-full w-full [transform-style:preserve-3d]"
                  animate={{ rotateY: view === "front" ? 0 : 180 }}
                  transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.img
                    layoutId={`garment-${p.id}`}
                    src={front}
                    alt={`${p.name}, front`}
                    className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)] [backface-visibility:hidden]"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={back}
                    alt={`${p.name}, back`}
                    className="absolute inset-0 h-full w-full object-contain drop-shadow-[0_30px_30px_rgba(0,0,0,0.3)] [backface-visibility:hidden] [transform:rotateY(180deg)]"
                  />
                </motion.div>
              </div>
              <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 rounded-full bg-ink p-1" role="tablist" aria-label="Garment side">
                {(["front", "back"] as const).map((v) => (
                  <button
                    key={v}
                    role="tab"
                    aria-selected={view === v}
                    type="button"
                    onClick={() => setView(v)}
                    className={cn(
                      "rounded-full px-4 py-1.5 font-mono text-xs uppercase transition-colors",
                      view === v ? "bg-signal text-ink" : "text-bone/70 hover:text-bone",
                    )}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* details side */}
            <motion.div
              className="flex flex-col gap-6 p-6 sm:p-10"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0, transition: { delay: 0.15, duration: 0.5 } }}
              exit={{ opacity: 0, transition: { duration: 0.15 } }}
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="label text-muted">//lifted off the rail</p>
                  <h2 id="garment-title" className="font-display mt-2 text-4xl sm:text-5xl">
                    {p.name}
                  </h2>
                </div>
                <button
                  type="button"
                  data-autofocus
                  onClick={() => setOpenProduct(null)}
                  aria-label="Close detail view"
                  className="grid size-10 shrink-0 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
                >
                  <X className="size-4" />
                </button>
              </div>
              <p className="text-fg/80">{p.description}</p>
              <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line text-sm">
                {[
                  ["Fabric", p.fabric],
                  ["GSM", p.gsm],
                  ["From", `${p.tag} / piece*`],
                  ["Details", p.details.join(" · ")],
                ].map(([k, v]) => (
                  <div key={k} className="bg-surface p-4">
                    <dt className="label text-muted">//{k.toLowerCase()}</dt>
                    <dd className="mt-1 font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <div>
                <p className="label mb-2 text-muted">//available methods</p>
                <ul className="flex flex-wrap gap-2">
                  {p.methods.map((m) => (
                    <li key={m} className="rounded-full border border-line px-3 py-1 text-xs">
                      {m}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-auto flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => addToQuote(p.id)}
                  className={cn(
                    "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-colors",
                    added ? "bg-fg text-bg" : "bg-accent text-accent-ink hover:bg-fg hover:text-bg",
                  )}
                >
                  {added ? <Check className="size-4" /> : <Plus className="size-4" />}
                  {added ? "Added to quote" : "Add to quote"}
                </button>
                <Link
                  href={`/services/${p.service}`}
                  onClick={() => setOpenProduct(null)}
                  className="rounded-full border border-line px-5 py-3 text-sm transition-colors hover:border-accent hover:text-accent"
                >
                  See the service
                </Link>
                {added && (
                  <Link
                    href="/#quote"
                    data-no-transition
                    onClick={() => setOpenProduct(null)}
                    className="label text-accent underline underline-offset-4"
                  >
                    //go to quote ({quote.length})
                  </Link>
                )}
              </div>
              <p className="label text-muted">*placeholder price · one-colour logo · GST extra</p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
