import type { Metadata } from "next";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteForm } from "@/components/quote/quote-form";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Visit the HALFSTITCH studio at Kamala Mills, Lower Parel, Mumbai, or WhatsApp us for a free quote.",
};

export default function ContactPage() {
  return (
    <>
      <PageHero eyebrow="//contact" title={"Walk in, call,\nor just WhatsApp."} word="HELLO" />
      <Container className="grid gap-6 pb-10 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-8 rounded-[2rem] border border-line p-8">
          <div>
            <p className="label text-muted">//studio</p>
            <address className="mt-2 text-xl not-italic">
              {site.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
          </div>
          <div>
            <p className="label text-muted">//talk to us (placeholders)</p>
            <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 block text-xl hover:text-accent">
              WhatsApp {site.phone}
            </a>
            <a href={site.phoneHref} className="block text-xl hover:text-accent">
              Call {site.phone}
            </a>
            <a href={`mailto:${site.email}`} className="block text-xl hover:text-accent">
              {site.email}
            </a>
          </div>
          <div>
            <p className="label text-muted">//studio hours</p>
            <dl className="mt-2 divide-y divide-line">
              {site.hours.map((h) => (
                <div key={h.day} className="flex justify-between py-2">
                  <dt>{h.day}</dt>
                  <dd className="font-mono">{h.time}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        {/* Map embed placeholder: replace with a Google Maps / Mapbox iframe for the real address. */}
        <div className="photo-slot relative min-h-[420px] overflow-hidden rounded-[2rem] border border-line" role="img" aria-label="Map placeholder for Kamala Mills, Lower Parel">
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full opacity-40" preserveAspectRatio="xMidYMid slice" aria-hidden>
            {Array.from({ length: 14 }).map((_, i) => (
              <path key={`h${i}`} d={`M0 ${i * 24 + (i % 3) * 4} L400 ${i * 22}`} stroke="var(--fg)" strokeOpacity=".15" />
            ))}
            {Array.from({ length: 18 }).map((_, i) => (
              <path key={`v${i}`} d={`M${i * 24} 0 L${i * 26 - 20} 300`} stroke="var(--fg)" strokeOpacity=".12" />
            ))}
            <path d="M0 200 C120 160, 220 220, 400 150" stroke="var(--fg)" strokeOpacity=".35" strokeWidth="8" fill="none" />
            <path d="M180 0 C190 100, 170 200, 210 300" stroke="var(--fg)" strokeOpacity=".3" strokeWidth="6" fill="none" />
          </svg>
          <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-full">
            <span className="pill-yellow block">HALFSTITCH · Unit 7</span>
            <span className="mx-auto block h-6 w-0.5 bg-accent" />
          </div>
          <span className="label absolute bottom-4 left-4 text-muted">//map embed placeholder · Kamala Mills, Lower Parel</span>
        </div>
      </Container>
      <QuoteForm />
    </>
  );
}
