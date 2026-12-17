"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "motion/react";
import { speedTiers } from "@/content/site";
import { TextReveal } from "@/components/motion/text-reveal";
import { MagneticButton } from "@/components/motion/magnetic";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const view = { once: true, amount: 0.45 } as const;

function Clock() {
  // 1 PM → 7 PM: the arc fills and the hand sweeps half the dial
  const r = 80;
  return (
    <motion.svg viewBox="0 0 200 200" className="h-full w-full" initial="a" whileInView="b" viewport={view} aria-hidden>
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeOpacity=".15" strokeWidth="2" />
      {Array.from({ length: 12 }).map((_, i) => (
        <line
          key={i}
          x1="100"
          y1="14"
          x2="100"
          y2={i % 3 === 0 ? 26 : 21}
          stroke="currentColor"
          strokeOpacity=".5"
          strokeWidth={i % 3 === 0 ? 3 : 1.5}
          transform={`rotate(${i * 30} 100 100)`}
        />
      ))}
      <motion.path
        d={`M ${100 + r * Math.sin(Math.PI / 6)} ${100 - r * Math.cos(Math.PI / 6)} A ${r} ${r} 0 0 1 ${100 + r * Math.sin((7 * Math.PI) / 6)} ${100 - r * Math.cos((7 * Math.PI) / 6)}`}
        fill="none"
        stroke="var(--accent)"
        strokeWidth="10"
        strokeLinecap="round"
        variants={{ a: { pathLength: 0 }, b: { pathLength: 1, transition: { duration: 1.8, ease: [0.65, 0, 0.35, 1] } } }}
      />
      <motion.g
        variants={{ a: { rotate: 30 }, b: { rotate: 210, transition: { duration: 1.8, ease: [0.65, 0, 0.35, 1] } } }}
      >
        {/* invisible disc keeps the group's bbox centred on the pivot */}
        <circle cx="100" cy="100" r="70" fill="none" />
        <line x1="100" y1="100" x2="100" y2="34" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
      </motion.g>
      <circle cx="100" cy="100" r="6" fill="var(--accent)" />
      <text x="120" y="58" className="fill-current font-mono" fontSize="10">1PM</text>
      <text x="66" y="150" className="fill-current font-mono" fontSize="10">7PM</text>
    </motion.svg>
  );
}

function NextDay() {
  return (
    <motion.svg viewBox="0 0 220 200" className="h-full w-full" initial="a" whileInView="b" viewport={view} aria-hidden>
      {[0, 1].map((i) => (
        <g key={i} transform={`translate(${i * 116 + 6} 40)`}>
          <rect width="96" height="112" rx="10" fill="none" stroke="currentColor" strokeOpacity=".3" strokeWidth="2" />
          <rect width="96" height="28" rx="10" fill="currentColor" fillOpacity=".1" />
          <text x="48" y="19" textAnchor="middle" className="fill-current font-mono" fontSize="10">
            {i === 0 ? "TODAY" : "TOMORROW"}
          </text>
          <text x="48" y="82" textAnchor="middle" className="fill-current font-display" fontSize="40">
            {i === 0 ? "D" : "D+1"}
          </text>
        </g>
      ))}
      <motion.path
        d="M 104 96 C 112 70, 118 70, 124 96"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="3"
        strokeDasharray="5 4"
        variants={{ a: { pathLength: 0 }, b: { pathLength: 1, transition: { duration: 0.8, delay: 0.3 } } }}
      />
      <motion.circle
        cx="170"
        cy="104"
        r="46"
        fill="none"
        stroke="var(--accent)"
        strokeWidth="4"
        variants={{ a: { pathLength: 0 }, b: { pathLength: 1, transition: { duration: 1.1, delay: 0.9, ease: "easeInOut" } } }}
      />
      <text x="54" y="180" textAnchor="middle" className="fill-current font-mono" fontSize="9" opacity=".6">approve</text>
      <text x="170" y="180" textAnchor="middle" className="fill-current font-mono" fontSize="9" opacity=".6">delivered, Mumbai</text>
    </motion.svg>
  );
}

function BulkCalendar() {
  return (
    <motion.svg viewBox="0 0 220 200" className="h-full w-full" initial="a" whileInView="b" viewport={view} aria-hidden>
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <text key={i} x={22 + i * 28} y="22" textAnchor="middle" className="fill-current font-mono" fontSize="9" opacity=".5">
          {d}
        </text>
      ))}
      {Array.from({ length: 28 }).map((_, i) => {
        const x = 10 + (i % 7) * 28;
        const y = 32 + Math.floor(i / 7) * 36;
        return (
          <g key={i}>
            <rect x={x} y={y} width="24" height="30" rx="4" fill="none" stroke="currentColor" strokeOpacity=".2" />
            <motion.rect
              x={x}
              y={y}
              width="24"
              height="30"
              rx="4"
              fill="var(--accent)"
              variants={{
                a: { opacity: 0, scale: 0.4 },
                b: { opacity: i < 25 ? 1 : 0.35, scale: 1, transition: { delay: 0.2 + i * 0.05, duration: 0.3 } },
              }}
              style={{ originX: `${x + 12}px`, originY: `${y + 15}px` }}
            />
          </g>
        );
      })}
      <motion.g variants={{ a: { opacity: 0 }, b: { opacity: 1, transition: { delay: 1.6 } } }}>
        <rect x="140" y="140" width="60" height="22" rx="11" fill="currentColor" />
        <text x="170" y="155" textAnchor="middle" className="font-mono" fontSize="9" fill="var(--bg)">
          SHIP ✈
        </text>
      </motion.g>
    </motion.svg>
  );
}

const ART = { clock: Clock, sun: NextDay, calendar: BulkCalendar };

export function SpeedTiers() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const el = track.current!;
        const distance = () => el.scrollWidth - window.innerWidth;
        gsap.to(el, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: section.current,
            start: "top top",
            end: () => "+=" + distance(),
            pin: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
            anticipatePin: 1,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: section },
  );

  return (
    <section ref={section} id="speed" aria-labelledby="speed-title" className="relative overflow-hidden md:h-screen">
      <div
        ref={track}
        className="flex flex-col gap-6 px-5 py-20 will-change-transform md:h-full md:w-max md:flex-row md:items-center md:gap-8 md:px-10 md:py-0"
      >
        <div className="flex shrink-0 flex-col justify-center md:w-[34vw] md:pr-8">
          <p className="label text-muted">//speed</p>
          <TextReveal as="h2" text={"How fast\ndo you need it?"} className="font-display mt-3 text-[clamp(3rem,6vw,6.5rem)]" />
          <p className="mt-5 max-w-sm text-fg/70">Three speeds. Pick the one that matches your quantity and your panic level.</p>
          <p className="label mt-8 hidden text-muted md:block">//keep scrolling →</p>
        </div>

        {speedTiers.map((t, i) => {
          const Art = ART[t.kind];
          return (
            <article
              key={t.id}
              className="relative flex shrink-0 flex-col overflow-hidden rounded-[2rem] border border-line bg-surface p-7 sm:p-10 md:h-[74vh] md:w-[min(78vw,1050px)] md:flex-row md:gap-10"
            >
              <span aria-hidden className="outline-type absolute -bottom-10 -right-4 text-[16rem] md:text-[22rem]">
                0{i + 1}
              </span>
              <div className="relative flex flex-1 flex-col">
                <span className="pill-yellow self-start">{t.qty}</span>
                <h3 className="font-display mt-6 text-[clamp(3rem,6.5vw,7.5rem)]">{t.name}</h3>
                <p className="mt-4 max-w-md text-xl text-fg/90">{t.line}</p>
                <p className="mt-3 max-w-md text-fg/60">{t.detail}</p>
                <div className="mt-auto pt-8">
                  <MagneticButton href={t.id === "bulk" ? "/#quote" : "/express"} variant="secondary">
                    {t.id === "bulk" ? "Get a bulk quote" : "How Express works"}
                  </MagneticButton>
                </div>
              </div>
              <div className="relative mt-8 aspect-square w-full max-w-[340px] self-center text-fg md:mt-0 md:w-[34%] md:max-w-none">
                <Art />
              </div>
            </article>
          );
        })}
        <div className="hidden w-[8vw] shrink-0 md:block" />
      </div>
    </section>
  );
}
