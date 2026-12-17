"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import Link from "next/link";
import { methods } from "@/content/methods";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const TEE =
  "M72 16 Q100 36 128 16 L160 24 Q178 40 196 64 L176 88 L160 76 L160 226 Q100 232 40 226 L40 76 L24 88 L4 64 Q22 40 40 24 Z";

/** The blank tee + one decoration layer per method (all animated by the GSAP timeline). */
function DecoratedTee() {
  return (
    <svg viewBox="0 0 200 240" className="h-full w-full overflow-visible" aria-hidden>
      <defs>
        <clipPath id="tee-clip">
          <path d={TEE} />
        </clipPath>
        <linearGradient id="tee-shade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".25" />
          <stop offset=".5" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".22" />
        </linearGradient>
        <linearGradient id="dtf-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FF6B3D" />
          <stop offset=".5" stopColor="#F5E400" />
          <stop offset="1" stopColor="#3DD6C6" />
        </linearGradient>
        <linearGradient id="dtg-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#7B5CFF" />
          <stop offset="1" stopColor="#FF5C9A" />
        </linearGradient>
        <linearGradient id="sub-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1E4FD8" />
          <stop offset="1" stopColor="#13B5E8" />
        </linearGradient>
        <linearGradient id="foil" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8C6A1F" />
          <stop offset=".35" stopColor="#F7E39A" />
          <stop offset=".55" stopColor="#C9A13B" />
          <stop offset="1" stopColor="#FFF4C2" />
        </linearGradient>
        <linearGradient id="film" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".85" />
          <stop offset=".5" stopColor="#e9eef2" stopOpacity=".65" />
          <stop offset="1" stopColor="#fff" stopOpacity=".9" />
        </linearGradient>
        <mask id="emb-mask">
          <path className="m-emb-mask" pathLength={1} d="M100 70 A26 26 0 1 0 100 122 A26 26 0 1 0 100 70 M100 70 L100 122" fill="none" stroke="#fff" strokeWidth="9" strokeDasharray="1 1" strokeDashoffset="1" />
        </mask>
        <filter id="dtg-blur">
          <feGaussianBlur className="m-dtg-blur" stdDeviation="6" />
        </filter>
      </defs>

      {/* blank */}
      <path d={TEE} fill="#EFEBE2" />
      <path d="M72 16 Q100 24 128 16 Q100 36 72 16 Z" fill="#b9b4aa" />
      <path d="M72 16 Q100 36 128 16" fill="none" stroke="#d9d4c9" strokeWidth="4.5" />

      {/* 1 · screen print: three ink layers */}
      <g className="m-layer m-screen" opacity="0">
        <rect className="m-screen-a" x="60" y="62" width="80" height="80" rx="40" fill="#F5E400" />
        <g className="m-screen-b">
          <path d="M60 102 L140 102" stroke="#0B0B0C" strokeWidth="7" />
          <path d="M100 62 L100 142" stroke="#0B0B0C" strokeWidth="7" />
        </g>
        <text className="m-screen-c" x="100" y="168" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="22" fill="#E2462C">
          BOLD RUN
        </text>
        <rect className="m-squeegee" x="40" y="54" width="120" height="5" rx="2" fill="#5d636b" />
      </g>

      {/* 2 · DTF: full-colour art under a peeling film */}
      <g className="m-layer m-dtf" opacity="0">
        <circle cx="100" cy="100" r="38" fill="url(#dtf-grad)" />
        <path d="M66 118 L88 92 L100 106 L114 86 L136 118 Z" fill="#0B0B0C" opacity=".85" />
        <text x="100" y="164" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="15" fill="#0B0B0C">
          FULL COLOUR
        </text>
        <g className="m-film" style={{ transformOrigin: "150px 54px" }}>
          <rect x="52" y="54" width="98" height="122" fill="url(#film)" stroke="#fff" strokeWidth=".8" />
          <path d="M60 60 L80 60" stroke="#fff" strokeWidth="2" opacity=".9" />
        </g>
      </g>

      {/* 3 · DTG: soft ink sinking in */}
      <g className="m-layer m-dtg" opacity="0">
        <g filter="url(#dtg-blur)">
          <circle cx="86" cy="96" r="26" fill="url(#dtg-grad)" opacity=".9" />
          <circle cx="114" cy="112" r="24" fill="#3DD6C6" opacity=".75" />
          <text x="100" y="166" textAnchor="middle" fontFamily="Georgia, serif" fontStyle="italic" fontSize="18" fill="#1A1C1F">
            soft hand
          </text>
        </g>
      </g>

      {/* 4 · sublimation: colour floods the garment */}
      <g className="m-layer m-sub" opacity="0" clipPath="url(#tee-clip)">
        <g className="m-sub-flood" style={{ transformOrigin: "100px 240px" }}>
          <rect x="0" y="0" width="200" height="240" fill="url(#sub-grad)" />
          {Array.from({ length: 12 }).map((_, i) => (
            <path key={i} d={`M${i * 26 - 80} 240 L${i * 26 - 20} 0 L${i * 26 - 10} 0 L${i * 26 - 70} 240 Z`} fill="#fff" opacity=".1" />
          ))}
          <path d="M0 196 L200 166 L200 180 L0 210 Z" fill="#F5E400" />
          <text x="100" y="128" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="44" fill="#fff">
            09
          </text>
        </g>
      </g>

      {/* 5 · embroidery: stitches drawing in */}
      <g className="m-layer m-emb" opacity="0">
        <g mask="url(#emb-mask)">
          <path d="M100 70 A26 26 0 1 0 100 122 A26 26 0 1 0 100 70" fill="none" stroke="#185B37" strokeWidth="7" strokeDasharray="2.2 1.4" />
          <path d="M100 70 L100 122" fill="none" stroke="#C9A46A" strokeWidth="7" strokeDasharray="2.2 1.4" />
        </g>
        <text className="m-emb-text" x="100" y="150" textAnchor="middle" fontFamily="var(--font-jetbrains), monospace" fontSize="9" fill="#185B37" opacity="0">
          EST. LOWER PAREL
        </text>
      </g>

      {/* 6 · puff print: raised ink */}
      <g className="m-layer m-puff" opacity="0">
        <text className="m-puff-shadow" x="100" y="118" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="46" fill="#9b9488">
          PUFF
        </text>
        <text className="m-puff-top" x="100" y="118" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="46" fill="#CCB2E0" stroke="#b49ad0" strokeWidth=".8">
          PUFF
        </text>
      </g>

      {/* 7 · vinyl / HTV: gold foil names & numbers */}
      <g className="m-layer m-vinyl" opacity="0">
        <g className="m-vinyl-print" opacity="0">
          <text x="100" y="76" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="18" letterSpacing="2" fill="url(#foil)">
            MEHTA
          </text>
          <text x="100" y="160" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="80" fill="url(#foil)">
            10
          </text>
        </g>
        <rect className="m-press" x="44" y="-80" width="112" height="70" rx="6" fill="#3a3e44" />
      </g>

      {/* 8 · labels */}
      <g className="m-layer m-labels" opacity="0">
        <rect className="m-label-neck" x="88" y="22" width="24" height="12" rx="1.5" fill="#0B0B0C" />
        <text className="m-label-neck" x="100" y="30.5" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="6.5" fill="#F5E400">
          YOURS
        </text>
        <g className="m-label-hem">
          <rect x="42" y="200" width="14" height="22" rx="1.5" fill="#F5E400" />
          <text x="49" y="214" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="6" fill="#0B0B0C">
            HS
          </text>
        </g>
        <g className="m-label-tag" style={{ transformOrigin: "140px 26px" }}>
          <path d="M140 26 L148 60" stroke="#0B0B0C" strokeWidth=".8" />
          <rect x="138" y="60" width="26" height="36" rx="2" fill="#EFEBE2" stroke="#0B0B0C" strokeWidth="1" />
          <text x="151" y="78" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="7" fill="#0B0B0C">
            YOUR
          </text>
          <text x="151" y="87" textAnchor="middle" fontFamily="Impact, sans-serif" fontSize="7" fill="#0B0B0C">
            BRAND
          </text>
        </g>
      </g>

      <path d={TEE} fill="url(#tee-shade)" pointerEvents="none" />
      <path d={TEE} fill="none" stroke="#b9b4aa" strokeWidth="1.2" />
    </svg>
  );
}

export function MethodsScene() {
  const reduce = useReducedMotion();
  const section = useRef<HTMLElement>(null);
  const [idx, setIdx] = useState(0);
  const n = methods.length;

  useGSAP(
    () => {
      if (reduce) return;
      const q = gsap.utils.selector(section);
      const tl = gsap.timeline({
        defaults: { ease: "power2.out" },
        scrollTrigger: {
          trigger: section.current,
          start: "top top",
          end: () => `+=${n * window.innerHeight * 0.85}`,
          pin: true,
          scrub: 0.6,
          invalidateOnRefresh: true,
          onUpdate: (self) => setIdx(Math.min(n - 1, Math.floor(self.progress * n * 0.9999))),
        },
      });
      const seg = (i: number, build: (t: number) => void) => {
        const t = i;
        tl.to(q(`.m-layer`)[i], { opacity: 1, duration: 0.1 }, t);
        build(t);
        if (i < n - 1) tl.to(q(`.m-layer`)[i], { opacity: 0, duration: 0.12 }, t + 0.88);
      };
      // screen: layers in one by one, squeegee sweeps each time
      seg(0, (t) => {
        tl.fromTo(q(".m-screen-a"), { opacity: 0 }, { opacity: 1, duration: 0.15 }, t + 0.08);
        tl.fromTo(q(".m-squeegee"), { y: 0 }, { y: 120, duration: 0.2, ease: "none" }, t + 0.05);
        tl.fromTo(q(".m-screen-b"), { opacity: 0 }, { opacity: 1, duration: 0.15 }, t + 0.3);
        tl.fromTo(q(".m-squeegee"), { y: 0 }, { y: 120, duration: 0.2, ease: "none", immediateRender: false }, t + 0.27);
        tl.fromTo(q(".m-screen-c"), { opacity: 0 }, { opacity: 1, duration: 0.15 }, t + 0.52);
        tl.fromTo(q(".m-squeegee"), { y: 0 }, { y: 120, duration: 0.2, ease: "none", immediateRender: false }, t + 0.49);
        tl.to(q(".m-squeegee"), { opacity: 0, duration: 0.05 }, t + 0.7);
      });
      // DTF: film peels away
      seg(1, (t) => {
        tl.fromTo(q(".m-film"), { rotate: 0, x: 0, y: 0, opacity: 1 }, { rotate: -38, x: 70, y: -40, opacity: 0, duration: 0.55, ease: "power1.inOut" }, t + 0.2);
      });
      // DTG: blur → sharp
      seg(2, (t) => {
        tl.fromTo(q(".m-dtg-blur"), { attr: { stdDeviation: 7 } }, { attr: { stdDeviation: 0 }, duration: 0.6 }, t + 0.1);
      });
      // sublimation: colour floods from the hem up
      seg(3, (t) => {
        tl.fromTo(q(".m-sub-flood"), { scaleY: 0 }, { scaleY: 1, duration: 0.6, ease: "power2.inOut" }, t + 0.08);
      });
      // embroidery: stitches draw in
      seg(4, (t) => {
        tl.fromTo(q(".m-emb-mask"), { attr: { "stroke-dashoffset": 1 } }, { attr: { "stroke-dashoffset": 0 }, duration: 0.6, ease: "none" }, t + 0.08);
        tl.to(q(".m-emb-text"), { opacity: 1, duration: 0.15 }, t + 0.6);
      });
      // puff: the ink rises
      seg(5, (t) => {
        tl.fromTo(q(".m-puff-top"), { y: 0 }, { y: -4, duration: 0.5 }, t + 0.15);
        tl.fromTo(q(".m-puff-shadow"), { opacity: 0 }, { opacity: 1, duration: 0.4 }, t + 0.15);
      });
      // vinyl: heat press comes down, lifts, foil revealed
      seg(6, (t) => {
        tl.fromTo(q(".m-press"), { y: 0, opacity: 1 }, { y: 136, duration: 0.25, ease: "power3.in" }, t + 0.1);
        tl.to(q(".m-vinyl-print"), { opacity: 1, duration: 0.01 }, t + 0.36);
        tl.to(q(".m-press"), { y: -20, opacity: 0, duration: 0.3, ease: "power2.out" }, t + 0.45);
      });
      // labels land
      seg(7, (t) => {
        tl.fromTo(q(".m-label-neck"), { y: -20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.25, stagger: 0.02 }, t + 0.1);
        tl.fromTo(q(".m-label-hem"), { x: -20, opacity: 0 }, { x: 0, opacity: 1, duration: 0.25 }, t + 0.3);
        tl.fromTo(q(".m-label-tag"), { rotate: -40, opacity: 0 }, { rotate: 0, opacity: 1, duration: 0.4, ease: "back.out(2)" }, t + 0.45);
      });
      tl.to({}, { duration: 0.2 }); // hold on the last state
    },
    { scope: section, dependencies: [reduce] },
  );

  const m = methods[idx];

  if (reduce) {
    return (
      <section id="methods" aria-labelledby="methods-title" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 lg:px-10">
        <p className="label text-muted">//methods</p>
        <h2 id="methods-title" className="font-display mt-3 text-6xl">Eight ways to put your mark on it.</h2>
        <ol className="mt-10 grid gap-4 sm:grid-cols-2">
          {methods.map((mm, i) => (
            <li key={mm.id} className="rounded-2xl border border-line p-6">
              <p className="label text-muted">0{i + 1}</p>
              <h3 className="font-display mt-2 text-3xl">{mm.name}</h3>
              <p className="mt-2 text-fg/70">{mm.short}</p>
            </li>
          ))}
        </ol>
        <p className="mt-10 text-xl">We pick the method by your artwork, fabric and budget, and we&apos;ll tell you why.</p>
      </section>
    );
  }

  return (
    <section ref={section} id="methods" aria-labelledby="methods-title" className="relative h-[100svh] overflow-hidden bg-graphite text-bone">
      <span aria-hidden className="outline-type absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[34vw] [-webkit-text-stroke-color:rgba(239,235,226,0.06)]">
        0{idx + 1}
      </span>
      <div className="relative mx-auto grid h-full max-w-[1440px] grid-rows-[auto_1fr_auto] gap-4 px-5 pb-6 pt-20 sm:px-8 md:grid-cols-[1fr_1.1fr_1fr] md:grid-rows-1 md:items-center md:gap-10 md:pb-0 md:pt-0 lg:px-10">
        {/* left: method list */}
        <div className="hidden md:block">
          <p className="label text-studio/60">//methods</p>
          <h2 id="methods-title" className="font-display mt-3 text-5xl lg:text-6xl">
            One blank.
            <br />
            Eight finishes.
          </h2>
          <ol className="mt-8 space-y-1.5">
            {methods.map((mm, i) => (
              <li key={mm.id} className={cn("flex items-center gap-3 font-mono text-xs transition-colors duration-300", i === idx ? "text-signal" : "text-studio/45")}>
                <span className="relative h-px w-8 overflow-hidden bg-studio/20">
                  <span className={cn("absolute inset-0 origin-left bg-signal transition-transform duration-500", i <= idx ? "scale-x-100" : "scale-x-0")} />
                </span>
                {mm.name}
              </li>
            ))}
          </ol>
        </div>

        <p className="label text-studio/60 md:hidden">//methods · {String(idx + 1).padStart(2, "0")}/08</p>

        {/* centre: the tee */}
        <div className="relative mx-auto h-full max-h-[46svh] w-full max-w-[520px] md:max-h-[74svh]">
          <div className="absolute inset-x-[18%] bottom-0 h-6 rounded-[50%] bg-black/40 blur-xl" />
          <DecoratedTee />
        </div>

        {/* right: swapping text */}
        <div className="relative min-h-[11rem] md:min-h-[18rem]">
          <AnimatePresence mode="wait">
            <motion.div
              key={m.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -24 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              <p className="font-mono text-xs text-signal">
                {String(idx + 1).padStart(2, "0")} / 08
              </p>
              <h3 className="font-display mt-2 text-4xl sm:text-5xl lg:text-6xl">{m.name}</h3>
              <p className="mt-3 text-lg text-bone/85">{m.short}</p>
              <p className="mt-2 hidden text-sm text-bone/55 sm:block">{m.scene}</p>
              <dl className="mt-5 hidden grid-cols-2 gap-3 text-sm sm:grid">
                <div>
                  <dt className="label text-studio/50">//best for</dt>
                  <dd>{m.bestFor}</dd>
                </div>
                <div>
                  <dt className="label text-studio/50">//min qty</dt>
                  <dd>{m.minQty}</dd>
                </div>
              </dl>
            </motion.div>
          </AnimatePresence>
          {idx === n - 1 && (
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-6 border-t border-studio/20 pt-4 text-bone">
              We pick the method by your artwork, fabric and budget, and we&apos;ll tell you why.{" "}
              <Link href="/methods" className="text-signal underline underline-offset-4">
                Compare them all
              </Link>
            </motion.p>
          )}
        </div>
      </div>
    </section>
  );
}
