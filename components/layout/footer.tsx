"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { ArrowUp, ArrowRight } from "lucide-react";
import { services } from "@/content/services";
import { methods } from "@/content/methods";
import { guides } from "@/content/guides";
import { site } from "@/content/site";
import { useLenis } from "@/components/providers/smooth-scroll";

const WORD = "HALFSTITCH".split("");

function Letter({ ch, i, progress, reduce }: { ch: string; i: number; progress: MotionValue<number>; reduce: boolean | null }) {
  const start = i * 0.045;
  const y = useTransform(progress, [start, start + 0.45], reduce ? ["0%", "0%"] : ["105%", "0%"]);
  const rotate = useTransform(progress, [start, start + 0.45], reduce ? [0, 0] : [12, 0]);
  return (
    <span className="inline-block overflow-hidden pb-[0.06em] leading-[0.86]">
      <motion.span className="inline-block origin-bottom-left" style={{ y, rotate }}>
        {ch}
      </motion.span>
    </span>
  );
}

export function Footer() {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  const cols = [
    { title: "Services", links: services.slice(0, 6).map((s) => ({ href: `/services/${s.slug}`, label: s.name })) },
    { title: "Methods", links: methods.slice(0, 6).map((m) => ({ href: `/methods#${m.id}`, label: m.name.replace(/ \(.*\)/, "") })) },
    {
      title: "Company",
      links: [
        { href: "/about", label: "About" },
        { href: "/work", label: "Our work" },
        { href: "/showroom", label: "Showroom" },
        { href: "/express", label: "Express" },
        { href: "/faq", label: "FAQ" },
        { href: "/contact", label: "Contact" },
      ],
    },
    { title: "Guides", links: guides.map((g) => ({ href: `/guides/${g.slug}`, label: g.title })) },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg pt-20">
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_2fr]">
          <div>
            <p className="label text-muted">//studio</p>
            <p className="font-display mt-3 text-5xl sm:text-6xl">{site.tagline}</p>
            <address className="mt-6 not-italic text-fg/80">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
              <a href={site.phoneHref} className="mt-3 block hover:text-accent">
                {site.phone} <span className="label text-muted">(call / WhatsApp · placeholder)</span>
              </a>
              <a href={`mailto:${site.email}`} className="block hover:text-accent">
                {site.email}
              </a>
            </address>
            <form
              className="mt-8 max-w-sm"
              onSubmit={(e) => {
                e.preventDefault();
                // TODO: connect to the newsletter provider
                console.info("[newsletter] signup", email);
                setJoined(true);
              }}
            >
              <label htmlFor="newsletter" className="label text-muted">
                //drops, restocks, studio notes. monthly-ish.
              </label>
              <div className="mt-2 flex items-center gap-2 border-b border-fg/30 pb-2 focus-within:border-accent">
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  className="w-full bg-transparent py-1 outline-none placeholder:text-muted"
                />
                <button type="submit" aria-label="Subscribe" className="grid size-9 shrink-0 place-items-center rounded-full bg-accent text-accent-ink">
                  <ArrowRight className="size-4" />
                </button>
              </div>
              {joined && <p className="label mt-2 text-accent">//you&apos;re on the list</p>}
            </form>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
            {cols.map((c) => (
              <div key={c.title}>
                <p className="label text-muted">//{c.title.toLowerCase()}</p>
                <ul className="mt-4 space-y-2 text-sm">
                  {c.links.map((l) => (
                    <li key={l.href}>
                      <Link href={l.href} className="text-fg/80 transition-colors hover:text-accent">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-6 text-sm text-muted">
          <div className="flex flex-wrap gap-5">
            {site.social.map((s) => (
              <a key={s.label} href={s.href} className="hover:text-accent">
                {s.label}
              </a>
            ))}
          </div>
          <p className="label">{site.gstin} · © {new Date().getFullYear()} HALFSTITCH (fictional studio)</p>
          <button
            type="button"
            onClick={() => (lenis ? lenis.scrollTo(0, { duration: 2 }) : window.scrollTo({ top: 0 }))}
            className="group flex items-center gap-2 rounded-full border border-line px-4 py-2 text-fg transition-colors hover:border-accent hover:text-accent"
          >
            Back to top <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" />
          </button>
        </div>
      </div>

      <div ref={ref} aria-hidden className="relative mt-6 select-none px-2 pb-4">
        <div className="font-display flex justify-center whitespace-nowrap text-[18.5vw] text-fg">
          {WORD.map((ch, i) => (
            <Letter key={i} ch={ch} i={i} progress={scrollYProgress} reduce={reduce} />
          ))}
        </div>
      </div>
    </footer>
  );
}
