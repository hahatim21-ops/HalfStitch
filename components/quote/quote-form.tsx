"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, Upload, X } from "lucide-react";
import { useStudio } from "@/components/providers/studio-provider";
import { getProduct } from "@/content/products";
import { site } from "@/content/site";
import { GarmentImg } from "@/components/motion/flip-garment";
import type { GarmentKind } from "@/lib/garment-svg";
import { cn } from "@/lib/utils";

const PRODUCTS: { id: string; label: string; kind: GarmentKind; color: string; accent?: string; services: string[] }[] = [
  { id: "tees", label: "T-shirts", kind: "tee", color: "#EFEBE2", services: ["custom-t-shirts"] },
  { id: "polos", label: "Polos", kind: "polo", color: "#185B37", services: ["custom-polos"] },
  { id: "hoodies", label: "Hoodies & sweats", kind: "hoodie", color: "#A0A5AB", services: ["hoodies-sweatshirts"] },
  { id: "jerseys", label: "Jerseys", kind: "jersey", color: "#1E4FD8", accent: "#F5E400", services: ["custom-jerseys"] },
  { id: "kits", label: "Tournament kit", kind: "shorts", color: "#1E4FD8", accent: "#F5E400", services: ["tournament-event-kits"] },
  { id: "uniforms", label: "Uniforms", kind: "apron", color: "#4F5A3A", accent: "#C9A46A", services: ["corporate-uniforms"] },
  { id: "shirts", label: "Formal shirts", kind: "shirt", color: "#A3D3EB", services: ["formal-shirts"] },
  { id: "merch", label: "Merch kits", kind: "tote", color: "#E4DCC8", services: ["onboarding-merch-kits"] },
  { id: "college", label: "College / fest", kind: "varsity", color: "#7A1F2B", accent: "#EFEBE2", services: ["college-fest-merch"] },
  { id: "caps", label: "Caps & accessories", kind: "cap", color: "#2A2D31", accent: "#F5E400", services: ["caps-accessories"] },
  { id: "private", label: "Private label", kind: "oversized", color: "#1A1C1F", services: ["private-label-production"] },
];

const QTY = ["1–15", "16–40", "41–100", "101–500", "500–1,000", "1,000+"];
const QTY_NOTE = ["Express same-day possible", "Next-Day possible", "Bulk pricing starts", "Sharper bulk pricing", "Physical sample included", "Let's talk production slots"];
const METHODS = ["Screen print", "DTF", "DTG", "Sublimation", "Embroidery", "Puff print", "Vinyl / HTV", "Woven labels"];
const NOT_SURE = "Not sure, recommend one";
const STEPS = ["Product", "Quantity", "Decoration", "Deadline & art", "Your details"];

interface FormState {
  products: string[];
  qty: number;
  methods: string[];
  deadline: string;
  files: File[];
  notes: string;
  name: string;
  company: string;
  phone: string;
  email: string;
  city: string;
}

function ThreadBurst() {
  const reduce = useReducedMotion();
  const bits = useMemo(
    () =>
      Array.from({ length: 34 }).map((_, i) => ({
        a: (i / 34) * Math.PI * 2 + Math.random() * 0.3,
        d: 120 + Math.random() * 220,
        r: Math.random() * 360,
        c: ["#F5E400", "#EFEBE2", "#C9CDD2", "#F5E400", "#1E4FD8"][i % 5],
        w: 18 + Math.random() * 26,
      })),
    [],
  );
  if (reduce) return null;
  return (
    <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/3 z-20">
      {bits.map((b, i) => (
        <motion.svg
          key={i}
          width={b.w}
          height="10"
          viewBox="0 0 40 10"
          className="absolute"
          initial={{ x: 0, y: 0, opacity: 1, rotate: b.r, scale: 0.4 }}
          animate={{ x: Math.cos(b.a) * b.d, y: Math.sin(b.a) * b.d + 80, opacity: 0, rotate: b.r + 180, scale: 1 }}
          transition={{ duration: 1.4 + Math.random() * 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <path d="M0 5 Q10 0 20 5 T40 5" fill="none" stroke={b.c} strokeWidth="2.4" strokeLinecap="round" strokeDasharray="5 3" />
        </motion.svg>
      ))}
    </div>
  );
}

export function QuoteForm() {
  const { quote, removeFromQuote } = useStudio();
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [drag, setDrag] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const [f, setF] = useState<FormState>({
    products: [],
    qty: 1,
    methods: [],
    deadline: "",
    files: [],
    notes: "",
    name: "",
    company: "",
    phone: "",
    email: "",
    city: "Mumbai",
  });

  // pre-fill products from pieces added on the rail / showroom
  useEffect(() => {
    const fromQuote = quote
      .map((id) => getProduct(id)?.service)
      .map((svc) => PRODUCTS.find((p) => p.services.includes(svc ?? ""))?.id)
      .filter(Boolean) as string[];
    if (fromQuote.length) setF((s) => ({ ...s, products: Array.from(new Set([...s.products, ...fromQuote])) }));
  }, [quote]);

  const toggle = (key: "products" | "methods", v: string) =>
    setF((s) => {
      let list = s[key].includes(v) ? s[key].filter((x) => x !== v) : [...s[key], v];
      if (key === "methods") list = v === NOT_SURE ? (list.includes(NOT_SURE) ? [NOT_SURE] : []) : list.filter((x) => x !== NOT_SURE);
      return { ...s, [key]: list };
    });

  const validate = (i: number) => {
    if (i === 0 && !f.products.length) return "Pick at least one product.";
    if (i === 2 && !f.methods.length) return "Pick a method, or let us recommend one.";
    if (i === 4) {
      if (!f.name.trim()) return "We need your name.";
      if (!/^[+\d][\d\s-]{7,}$/.test(f.phone.trim())) return "Add a phone / WhatsApp number we can reach.";
      if (f.email && !/^\S+@\S+\.\S+$/.test(f.email)) return "That email doesn't look right.";
    }
    return null;
  };

  const go = (d: number) => {
    if (d > 0) {
      const err = validate(step);
      if (err) return setError(err);
    }
    setError(null);
    setDir(d);
    setStep((s) => Math.max(0, Math.min(STEPS.length - 1, s + d)));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < STEPS.length - 1) return go(1);
    const err = validate(4);
    if (err) return setError(err);
    const payload = {
      ...f,
      qty: QTY[f.qty],
      files: f.files.map((x) => ({ name: x.name, size: x.size, type: x.type })),
      railPieces: quote,
      submittedAt: new Date().toISOString(),
    };
    // TODO: wire this up to email / WhatsApp Business API / CRM (e.g. a Next.js route handler
    // that forwards to Resend + a CRM webhook). Files are client-side only for now.
    console.info("[HALFSTITCH quote request]", payload);
    setDone(true);
  };

  const onFiles = (list: FileList | null) => {
    if (!list) return;
    setF((s) => ({ ...s, files: [...s.files, ...Array.from(list)].slice(0, 6) }));
  };

  const progress = done ? 1 : step / (STEPS.length - 1);
  const minDate = new Date().toISOString().slice(0, 10);

  return (
    <section id="quote" aria-labelledby="quote-title" className="mx-auto max-w-[1440px] scroll-mt-16 px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr]">
        <div>
          <p className="label text-muted">//free quote & mockup</p>
          <h2 id="quote-title" className="font-display mt-3 text-[clamp(3rem,6.5vw,6.5rem)]">
            Tell us what
            <br />
            you&apos;re making.
          </h2>
          <p className="mt-6 max-w-md text-fg/70">
            Five quick steps. We reply with pricing, fabric options and a free mockup, usually the same day. Prefer to chat?
          </p>
          <div className="mt-6 space-y-2 text-sm">
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="block hover:text-accent">
              WhatsApp {site.phone} <span className="label text-muted">(fastest)</span>
            </a>
            <a href={`mailto:${site.email}`} className="block hover:text-accent">
              {site.email}
            </a>
            <p className="text-muted">{site.address.join(", ")}</p>
          </div>
          {quote.length > 0 && (
            <div className="mt-8">
              <p className="label text-muted">//from the rail ({quote.length})</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {quote.map((id) => {
                  const p = getProduct(id);
                  if (!p) return null;
                  return (
                    <li key={id} className="flex items-center gap-2 rounded-full border border-line py-1 pl-1 pr-2 text-xs">
                      <GarmentImg art={{ kind: p.kind, color: p.color, accent: p.accent }} alt="" className="size-7 rounded-full bg-surface-2" />
                      {p.name}
                      <button type="button" aria-label={`Remove ${p.name}`} onClick={() => removeFromQuote(id)} className="hover:text-accent">
                        <X className="size-3" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>

        <div ref={top} className="relative overflow-hidden rounded-[2rem] border border-line bg-surface p-6 sm:p-10">
          {/* progress thread */}
          <div className="mb-8">
            <div className="flex justify-between font-mono text-[11px] text-muted">
              {STEPS.map((s, i) => (
                <span key={s} className={cn("hidden transition-colors sm:inline", i <= step && "text-fg", i === step && !done && "text-accent")}>
                  0{i + 1} {s}
                </span>
              ))}
              <span className="sm:hidden">
                Step {step + 1} / {STEPS.length} · {STEPS[step]}
              </span>
            </div>
            <svg className="mt-3 h-3 w-full" viewBox="0 0 100 6" preserveAspectRatio="none" aria-hidden>
              <path d="M0 3 Q12.5 0 25 3 T50 3 T75 3 T100 3" fill="none" stroke="var(--line)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" strokeDasharray="4 4" />
              <motion.path
                d="M0 3 Q12.5 0 25 3 T50 3 T75 3 T100 3"
                fill="none"
                stroke="var(--accent)"
                strokeWidth="2.5"
                vectorEffect="non-scaling-stroke"
                animate={{ pathLength: Math.max(0.02, progress) }}
                transition={{ type: "spring", stiffness: 120, damping: 20 }}
              />
            </svg>
          </div>

          {done ? (
            <div className="relative py-10 text-center">
              <ThreadBurst />
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", stiffness: 260, damping: 16 }} className="mx-auto grid size-16 place-items-center rounded-full bg-accent text-accent-ink">
                <Check className="size-8" />
              </motion.div>
              <h3 className="font-display mt-6 text-5xl">Stitched. We&apos;ve got it.</h3>
              <p className="mx-auto mt-3 max-w-md text-fg/70">
                Thanks{f.name ? `, ${f.name.split(" ")[0]}` : ""}. A designer will WhatsApp you with pricing and a first mockup, usually within a few hours.
              </p>
              <p className="label mt-4 text-muted">(demo: the request was logged to the browser console)</p>
              <button
                type="button"
                className="mt-8 rounded-full border border-line px-5 py-2.5 text-sm hover:border-accent hover:text-accent"
                onClick={() => {
                  setDone(false);
                  setStep(0);
                }}
              >
                Start another quote
              </button>
            </div>
          ) : (
            <form onSubmit={submit} noValidate>
              <div className="relative min-h-[360px]">
                <AnimatePresence mode="wait" custom={dir} initial={false}>
                  <motion.fieldset
                    key={step}
                    custom={dir}
                    initial={{ opacity: 0, x: dir * 40 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: dir * -40 }}
                    transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  >
                    {step === 0 && (
                      <>
                        <legend className="font-display text-4xl">What are we making?</legend>
                        <p className="mt-1 text-sm text-muted">Pick one or more.</p>
                        <div className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-3">
                          {PRODUCTS.map((p) => {
                            const on = f.products.includes(p.id);
                            return (
                              <button
                                key={p.id}
                                type="button"
                                aria-pressed={on}
                                onClick={() => toggle("products", p.id)}
                                className={cn(
                                  "group flex items-center gap-2 rounded-2xl border px-3 py-2.5 text-left text-sm transition-all",
                                  on ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-fg/40",
                                )}
                              >
                                <GarmentImg art={{ kind: p.kind, color: p.color, accent: p.accent }} alt="" className="size-8 shrink-0 transition-transform group-hover:-rotate-6 group-hover:scale-110" />
                                {p.label}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {step === 1 && (
                      <>
                        <legend className="font-display text-4xl">How many pieces?</legend>
                        <p className="mt-1 text-sm text-muted">Roughly is fine.</p>
                        <p className="font-display mt-10 text-7xl text-accent sm:text-8xl">{QTY[f.qty]}</p>
                        <p className="label mt-2 text-muted">//{QTY_NOTE[f.qty].toLowerCase()}</p>
                        <label htmlFor="qty" className="sr-only">
                          Quantity range
                        </label>
                        <input
                          id="qty"
                          type="range"
                          min={0}
                          max={QTY.length - 1}
                          step={1}
                          value={f.qty}
                          aria-valuetext={`${QTY[f.qty]} pieces`}
                          onChange={(e) => setF((s) => ({ ...s, qty: Number(e.target.value) }))}
                          className="mt-8 w-full accent-[var(--accent)]"
                        />
                        <div className="mt-2 flex justify-between font-mono text-[10px] text-muted sm:text-xs">
                          {QTY.map((q, i) => (
                            <button key={q} type="button" onClick={() => setF((s) => ({ ...s, qty: i }))} className={cn(i === f.qty && "text-accent")}>
                              {q}
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {step === 2 && (
                      <>
                        <legend className="font-display text-4xl">How should we decorate it?</legend>
                        <p className="mt-1 text-sm text-muted">Pick any, or let us choose. We&apos;ll explain why.</p>
                        <div className="mt-6 flex flex-wrap gap-2">
                          {[...METHODS, NOT_SURE].map((m) => {
                            const on = f.methods.includes(m);
                            return (
                              <button
                                key={m}
                                type="button"
                                aria-pressed={on}
                                onClick={() => toggle("methods", m)}
                                className={cn(
                                  "rounded-full border px-4 py-2 text-sm transition-colors",
                                  on ? "border-accent bg-accent text-accent-ink" : "border-line hover:border-fg/40",
                                  m === NOT_SURE && !on && "border-dashed",
                                )}
                              >
                                {m}
                              </button>
                            );
                          })}
                        </div>
                      </>
                    )}

                    {step === 3 && (
                      <>
                        <legend className="font-display text-4xl">When, and what art?</legend>
                        <div className="mt-6 grid gap-5 sm:grid-cols-2">
                          <label className="block">
                            <span className="label text-muted">//needed by</span>
                            <input
                              type="date"
                              min={minDate}
                              value={f.deadline}
                              onChange={(e) => setF((s) => ({ ...s, deadline: e.target.value }))}
                              className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none focus:border-accent [color-scheme:inherit]"
                            />
                          </label>
                          <label className="block">
                            <span className="label text-muted">//anything else</span>
                            <input
                              type="text"
                              value={f.notes}
                              onChange={(e) => setF((s) => ({ ...s, notes: e.target.value }))}
                              placeholder="Colours, sizes, placements…"
                              className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none focus:border-accent"
                            />
                          </label>
                        </div>
                        <div
                          role="button"
                          tabIndex={0}
                          onClick={() => fileInput.current?.click()}
                          onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), fileInput.current?.click())}
                          onDragOver={(e) => {
                            e.preventDefault();
                            setDrag(true);
                          }}
                          onDragLeave={() => setDrag(false)}
                          onDrop={(e) => {
                            e.preventDefault();
                            setDrag(false);
                            onFiles(e.dataTransfer.files);
                          }}
                          className={cn(
                            "mt-5 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-8 text-center transition-colors",
                            drag ? "border-accent bg-accent/10" : "border-line hover:border-fg/40",
                          )}
                        >
                          <Upload className="size-6 text-accent" />
                          <p className="mt-2 text-sm">Drop your logo or artwork here, or click to browse</p>
                          <p className="label mt-1 text-muted">AI, PDF, SVG, PNG, JPG · up to 6 files</p>
                          <input ref={fileInput} type="file" multiple className="sr-only" accept=".ai,.pdf,.svg,.eps,.png,.jpg,.jpeg,.psd" onChange={(e) => onFiles(e.target.files)} />
                        </div>
                        {f.files.length > 0 && (
                          <ul className="mt-3 flex flex-wrap gap-2">
                            {f.files.map((file, i) => (
                              <li key={i} className="flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 font-mono text-xs">
                                {file.name}
                                <button type="button" aria-label={`Remove ${file.name}`} onClick={() => setF((s) => ({ ...s, files: s.files.filter((_, j) => j !== i) }))}>
                                  <X className="size-3" />
                                </button>
                              </li>
                            ))}
                          </ul>
                        )}
                      </>
                    )}

                    {step === 4 && (
                      <>
                        <legend className="font-display text-4xl">Who should we send it to?</legend>
                        <div className="mt-6 grid gap-4 sm:grid-cols-2">
                          {(
                            [
                              ["name", "Name *", "text", "name"],
                              ["company", "Company / team / college", "text", "organization"],
                              ["phone", "Phone / WhatsApp *", "tel", "tel"],
                              ["email", "Email", "email", "email"],
                              ["city", "Delivery city / country", "text", "address-level2"],
                            ] as const
                          ).map(([k, label, type, auto]) => (
                            <label key={k} className={cn("block", k === "city" && "sm:col-span-2")}>
                              <span className="label text-muted">//{label.toLowerCase()}</span>
                              <input
                                type={type}
                                autoComplete={auto}
                                value={f[k]}
                                onChange={(e) => setF((s) => ({ ...s, [k]: e.target.value }))}
                                className="mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 outline-none focus:border-accent"
                              />
                            </label>
                          ))}
                        </div>
                      </>
                    )}
                  </motion.fieldset>
                </AnimatePresence>
              </div>

              <p role="alert" className="min-h-6 text-sm text-accent">
                {error}
              </p>
              <div className="mt-4 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => go(-1)}
                  disabled={step === 0}
                  className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm transition-opacity disabled:opacity-30"
                >
                  <ArrowLeft className="size-4" /> Back
                </button>
                <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-ink transition-transform hover:scale-[1.03]">
                  {step === STEPS.length - 1 ? "Send my quote request" : "Next"} <ArrowRight className="size-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
