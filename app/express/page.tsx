import type { Metadata } from "next";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { FaqList } from "@/components/home/faq";
import { getFaqs } from "@/content/faq";
import { site } from "@/content/site";
import { Countdown } from "./countdown";

export const metadata: Metadata = {
  title: "Express: same-day & next-day",
  description: "Same-day custom tees if you order and pay by 1 PM. Next-day delivery in Mumbai for 16–40 pieces.",
};

const TIMELINE = [
  { t: "Before 1 PM", d: "WhatsApp your logo and sizes. We send a mockup in minutes." },
  { t: "Approve & pay", d: "Lock the mockup and pay in full. The clock starts." },
  { t: "1 – 6 PM", d: "DTF printed, pressed, checked and folded." },
  { t: "By 7 PM", d: "Pick up at Kamala Mills or we send a courier across Mumbai." },
];

export default function ExpressPage() {
  return (
    <>
      <PageHero
        eyebrow="//express"
        title={"Need it today?\nWe can do that."}
        intro="Same-Day for 1–15 tees when you order and pay by 1 PM. Next-Day for 16–40 pieces delivered across Mumbai. No minimums, no drama."
        word="TODAY"
      />
      <Container className="pb-16">
        <Countdown />
      </Container>

      <Container className="grid gap-6 pb-24 md:grid-cols-2">
        {[
          { name: "Same-Day", qty: "1–15 pieces", line: "Order and pay by 1 PM. Ready by 7 PM.", notes: ["DTF print on tees", "Full colour, any design", "Pick up or Mumbai courier"] },
          { name: "Next-Day", qty: "16–40 pieces", line: "Approve the mockup today. Delivered in Mumbai tomorrow.", notes: ["DTF or vinyl", "Tees, polos, hoodies", "Paid in full upfront"] },
        ].map((t) => (
          <article key={t.name} className="rounded-[2rem] border border-line p-8 sm:p-10">
            <span className="pill-yellow">{t.qty}</span>
            <h2 className="font-display mt-6 text-6xl sm:text-7xl">{t.name}</h2>
            <p className="mt-4 text-xl">{t.line}</p>
            <ul className="mt-6 space-y-2 text-fg/70">
              {t.notes.map((n) => (
                <li key={n} className="flex items-center gap-2">
                  <span className="size-1.5 rounded-full bg-accent" /> {n}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </Container>

      <Container className="pb-24">
        <p className="label text-muted">//how a same-day order runs</p>
        <ol className="mt-8 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4">
          {TIMELINE.map((s, i) => (
            <li key={s.t} className="bg-bg p-6">
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <h3 className="font-display mt-3 text-3xl">{s.t}</h3>
              <p className="mt-2 text-sm text-fg/70">{s.d}</p>
            </li>
          ))}
        </ol>
        <p className="mt-6 text-fg/70">
          Fastest route: WhatsApp{" "}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="text-accent underline underline-offset-4">
            {site.phone}
          </a>{" "}
          with your logo. (Placeholder number.)
        </p>
      </Container>

      <Container className="grid gap-10 pb-10 lg:grid-cols-[1fr_2fr]">
        <h2 className="font-display text-5xl">Express questions.</h2>
        <FaqList items={getFaqs(["minimum", "tomorrow", "payment", "artwork"])} />
      </Container>
      <QuoteCta title="Start the clock." line="Send your logo now and we'll mock it up while you finish your coffee." />
    </>
  );
}
