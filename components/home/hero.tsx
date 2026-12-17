"use client";

import { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ProductRail } from "@/components/rail/product-rail";
import { railProducts, type Product } from "@/content/products";
import { stats } from "@/content/clients";
import { site } from "@/content/site";
import { TextReveal } from "@/components/motion/text-reveal";
import { MagneticButton } from "@/components/motion/magnetic";
import { VelocityMarquee } from "@/components/motion/velocity-marquee";
import { useIntroReady } from "@/components/motion/use-intro-ready";
import { WhatsAppIcon } from "@/components/layout/icons";

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const ready = useIntroReady();
  const reduce = useReducedMotion();
  const [current, setCurrent] = useState<Product | null>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // the giant word drifts slower than the rail
  const wordY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 260]);
  const railY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -60]);

  return (
    <section ref={ref} className="relative overflow-hidden pt-24 sm:pt-28" aria-labelledby="hero-title">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid items-end gap-6 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <motion.p
              className="label flex items-center gap-2 text-muted"
              initial={{ opacity: 0, y: 10 }}
              animate={ready ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              <span className="size-1.5 rounded-full bg-accent" /> New season · Ten blanks on the rail
            </motion.p>
            <TextReveal
              as="h1"
              trigger={ready}
              text={"Your logo. Our rail.\nBuilt to be worn."}
              highlight={["rail"]}
              className="font-display mt-4 text-[clamp(2.9rem,6.3vw,7.2rem)]"
            />
          </div>
          <motion.div
            className="flex flex-col gap-5 lg:pb-3"
            initial={{ opacity: 0, y: 20 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className="max-w-sm text-lg text-fg/80">
              Slide a hanger, lift a piece, see the back. Every piece here can carry your print.
            </p>
            <div className="flex flex-wrap gap-3">
              <MagneticButton href="/#quote">Get a free mockup</MagneticButton>
              <MagneticButton href={site.whatsapp} external variant="secondary">
                <WhatsAppIcon className="size-4" /> WhatsApp us
              </MagneticButton>
            </div>
          </motion.div>
        </div>
      </div>

      {/* the rail with CUSTOM behind it */}
      <div className="relative mt-8 sm:mt-10">
        <motion.div aria-hidden className="pointer-events-none absolute inset-x-0 top-[6%] flex justify-center" style={{ y: wordY }}>
          <span className="outline-type text-[clamp(8rem,30vw,30rem)]">CUSTOM</span>
        </motion.div>
        <motion.div style={{ y: railY }} className="relative mx-auto max-w-[1600px]">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <ProductRail items={railProducts} ariaLabel="Our blanks on the rail" onActiveChange={setCurrent} />
          </motion.div>
        </motion.div>
        <p className="label mx-auto mt-1 max-w-[1440px] px-5 text-right text-muted sm:px-8 lg:px-10" aria-hidden>
          {current ? `//${current.name.toLowerCase()} · ${current.fabric.toLowerCase()}` : "//hover a hanger"}
        </p>
      </div>

      {/* stats ticker */}
      <div className="mt-10 border-y border-line py-4">
        <VelocityMarquee baseVelocity={-1.5} skew={false}>
          {stats.map((s) => (
            <span key={s.label} className="flex items-center gap-4 px-6 font-mono text-sm uppercase tracking-wide">
              <span className="text-fg">
                {s.value.toLocaleString("en-IN")}
                {s.suffix}
              </span>
              <span className="text-muted">{s.label}</span>
              <span className="text-accent">✳</span>
            </span>
          ))}
          <span className="label px-6 text-muted">(placeholder numbers)</span>
          <span className="px-6 text-accent">✳</span>
        </VelocityMarquee>
      </div>
    </section>
  );
}
