"use client";

import { motion, useReducedMotion } from "motion/react";
import world from "@/content/world-dots.json";
import { destinations } from "@/content/site";
import { TextReveal } from "@/components/motion/text-reveal";

type Pins = Record<string, [number, number]>;
const pins = world.pins as unknown as Pins;
const [mx, my] = pins.mumbai;

function arc(to: [number, number]) {
  const [tx, ty] = to;
  const dx = tx - mx;
  const dist = Math.hypot(dx, ty - my);
  const cx = (mx + tx) / 2;
  const cy = Math.min(my, ty) - dist * 0.35;
  return `M${mx} ${my} Q${cx} ${cy} ${tx} ${ty}`;
}

export function WorldMap() {
  const reduce = useReducedMotion();
  return (
    <section aria-labelledby="intl-title" className="mx-auto max-w-[1440px] px-5 py-24 sm:px-8 sm:py-32 lg:px-10">
      <div className="grid gap-10 lg:grid-cols-[1fr_2fr] lg:items-center">
        <div>
          <p className="label text-muted">//international orders</p>
          <TextReveal as="h2" text={"From Mumbai\nto your door."} className="font-display mt-3 text-[clamp(3rem,6vw,6rem)]" />
          <p className="mt-6 max-w-md text-fg/75">
            We ship worldwide. Invoice in INR or USD, approve mockups over WhatsApp, and we&apos;ll courier sample swatches before you
            commit to the run.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2">
            {destinations.map((d) => (
              <li key={d.id} className="rounded-full border border-line px-3 py-1 font-mono text-xs">
                {d.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <svg viewBox={`0 0 ${world.width} ${world.height}`} className="h-auto w-full" role="img" aria-label="Map of shipping routes from Mumbai">
            {world.points.map(([x, y], i) => (
              <circle key={i} cx={x} cy={y} r={0.24} fill="var(--fg)" opacity={0.22} />
            ))}
            {destinations.map((d, i) => {
              const to = pins[d.id];
              const p = arc(to);
              return (
                <g key={d.id}>
                  <motion.path
                    d={p}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth={0.28}
                    strokeLinecap="round"
                    initial={{ pathLength: reduce ? 1 : 0, opacity: 0.9 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true, margin: "0px 0px -20% 0px" }}
                    transition={{ duration: 1.4, delay: 0.2 + i * 0.15, ease: [0.65, 0, 0.35, 1] }}
                  />
                  {!reduce && (
                    <circle r={0.5} fill="var(--accent)">
                      <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${1.6 + i * 0.2}s`} repeatCount="indefinite" path={p} />
                    </circle>
                  )}
                  <circle cx={to[0]} cy={to[1]} r={0.7} fill="var(--bg)" stroke="var(--accent)" strokeWidth={0.3} />
                </g>
              );
            })}
            <circle cx={mx} cy={my} r={1.1} fill="var(--accent)" />
            {!reduce && (
              <circle cx={mx} cy={my} r={1.1} fill="none" stroke="var(--accent)" strokeWidth={0.25}>
                <animate attributeName="r" from="1.1" to="4" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="1" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
            )}
          </svg>
          <span className="pill-yellow absolute" style={{ left: `${(mx / world.width) * 100}%`, top: `${(my / world.height) * 100 + 4}%` }}>
            Mumbai HQ
          </span>
        </div>
      </div>
    </section>
  );
}
