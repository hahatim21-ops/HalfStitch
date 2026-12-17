"use client";

import Link from "next/link";
import { MagneticButton } from "@/components/motion/magnetic";
import { site } from "@/content/site";
import { WhatsAppIcon } from "./icons";

export function QuoteCta({ title = "Ready when you are.", line = "Free mockup, honest quote, usually the same day." }: { title?: string; line?: string }) {
  return (
    <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-10">
      <div className="relative overflow-hidden rounded-[2rem] bg-accent p-8 text-accent-ink sm:p-14">
        <span aria-hidden className="outline-type absolute -bottom-8 right-0 text-[12rem] [-webkit-text-stroke-color:rgba(11,11,12,0.12)] sm:text-[18rem]">
          QUOTE
        </span>
        <p className="font-mono text-xs">//next step</p>
        <h2 className="font-display mt-3 max-w-3xl text-[clamp(3rem,7vw,6.5rem)]">{title}</h2>
        <p className="mt-4 max-w-lg text-lg">{line}</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/#quote" className="rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-bone transition-transform hover:scale-[1.03]">
            Get a free mockup
          </Link>
          <MagneticButton href={site.whatsapp} external variant="secondary" className="border-ink/30 text-ink">
            <WhatsAppIcon className="size-4" /> WhatsApp us
          </MagneticButton>
        </div>
      </div>
    </section>
  );
}
