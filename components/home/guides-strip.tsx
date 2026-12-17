"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { guides } from "@/content/guides";

export function GuidesStrip() {
  return (
    <section aria-labelledby="guides-title" className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 lg:px-10">
      <div className="flex items-end justify-between">
        <h2 id="guides-title" className="font-display text-5xl sm:text-6xl">
          Order like a pro.
        </h2>
        <p className="label text-muted">//guides</p>
      </div>
      <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {guides.map((g, i) => (
          <motion.li
            key={g.slug}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.07, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              href={`/guides/${g.slug}`}
              className="group flex h-full min-h-[240px] flex-col justify-between rounded-[1.5rem] border border-line p-6 transition-colors duration-500 hover:border-accent hover:bg-accent hover:text-accent-ink"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs opacity-60">guide 0{i + 1} · {g.readTime}</span>
                <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:rotate-45" />
              </div>
              <div>
                <h3 className="font-display text-3xl">{g.title}</h3>
                <p className="mt-2 text-sm opacity-70">{g.dek}</p>
              </div>
            </Link>
          </motion.li>
        ))}
      </ul>
    </section>
  );
}
