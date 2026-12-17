"use client";

import { clients, type Client } from "@/content/clients";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";
import { cn } from "@/lib/utils";

const styleClass: Record<Client["style"], string> = {
  sans: "font-sans font-semibold tracking-tight",
  serif: "font-serif italic",
  mono: "font-mono uppercase tracking-tight",
  display: "font-display uppercase tracking-wide",
  wide: "font-sans font-black uppercase tracking-[0.18em] text-[0.8em]",
};

function Wordmark({ c }: { c: Client }) {
  return (
    <span
      className={cn(
        "mx-7 whitespace-nowrap text-[clamp(1.4rem,2.6vw,2.4rem)] text-fg/35 grayscale transition-colors duration-300 hover:text-accent sm:mx-10",
        styleClass[c.style],
      )}
    >
      {c.name}
    </span>
  );
}

export function ClientsMarquee() {
  const half = Math.ceil(clients.length / 2);
  return (
    <section aria-labelledby="clients-title" className="py-20 sm:py-28">
      <div className="mx-auto mb-10 flex max-w-[1440px] items-end justify-between px-5 sm:px-8 lg:px-10">
        <h2 id="clients-title" className="label text-muted">
          //worn by teams at
        </h2>
        <span className="label text-muted">(placeholder clients)</span>
      </div>
      <div className="flex flex-col gap-6">
        <VelocityMarquee baseVelocity={-2.2}>
          {clients.slice(0, half).map((c) => (
            <Wordmark key={c.name} c={c} />
          ))}
        </VelocityMarquee>
        <VelocityMarquee baseVelocity={2.2}>
          {clients.slice(half).map((c) => (
            <Wordmark key={c.name} c={c} />
          ))}
        </VelocityMarquee>
      </div>
    </section>
  );
}
