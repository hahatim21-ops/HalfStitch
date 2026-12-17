import type { Metadata } from "next";
import { methods } from "@/content/methods";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { MethodsScene } from "@/components/home/methods-scene";
import { FadeUp } from "@/components/motion/text-reveal";

export const metadata: Metadata = {
  title: "Decoration methods",
  description: "Screen print, DTF, DTG, sublimation, embroidery, puff, vinyl and labels: what each is best for, and what it costs at 50 vs 500 pieces.",
};

export default function MethodsPage() {
  return (
    <>
      <PageHero
        eyebrow="//methods"
        title={"Eight ways to\nput your mark on it."}
        intro="We pick the method by your artwork, fabric and budget, and we'll tell you why. Here's the cheat sheet we use ourselves."
        word="INK"
      />

      <Container className="pb-24">
        <div className="overflow-x-auto rounded-2xl border border-line" data-lenis-prevent-wheel>
          <table className="w-full min-w-[900px] text-left text-sm">
            <caption className="sr-only">Comparison of decoration methods</caption>
            <thead className="bg-surface font-mono text-xs text-muted">
              <tr>
                {["Method", "Best for", "Min qty", "Colours", "Feel", "Durability", "Cost @ 50", "Cost @ 500"].map((h) => (
                  <th key={h} scope="col" className="p-4 font-normal">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {methods.map((m) => (
                <tr key={m.id} className="border-t border-line transition-colors hover:bg-surface">
                  <th scope="row" className="p-4">
                    <a href={`#${m.id}`} className="font-display text-xl hover:text-accent">
                      {m.name}
                    </a>
                  </th>
                  <td className="p-4">{m.bestFor}</td>
                  <td className="p-4 font-mono">{m.minQty}</td>
                  <td className="p-4">{m.colours}</td>
                  <td className="p-4">{m.feel}</td>
                  <td className="p-4">{m.durability}</td>
                  <td className="p-4 font-mono text-accent">{m.cost50}</td>
                  <td className="p-4 font-mono text-accent">{m.cost500}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="label mt-3 text-muted">₹ = cheapest per piece · ₹₹₹₹ = most expensive per piece (relative, placeholder)</p>
      </Container>

      <MethodsScene />

      <Container className="py-24">
        <ol className="grid gap-6 md:grid-cols-2">
          {methods.map((m, i) => (
            <li key={m.id} id={m.id} className="scroll-mt-28">
              <FadeUp>
                <article className="h-full rounded-[1.75rem] border border-line p-8">
                  <p className="font-mono text-xs text-accent">0{i + 1}</p>
                  <h2 className="font-display mt-3 text-5xl">{m.name}</h2>
                  <p className="mt-3 text-lg">{m.short}</p>
                  <p className="mt-3 text-fg/70">{m.description}</p>
                  <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-line pt-5 text-sm">
                    <div>
                      <dt className="label text-muted">//best for</dt>
                      <dd>{m.bestFor}</dd>
                    </div>
                    <div>
                      <dt className="label text-muted">//minimum</dt>
                      <dd>{m.minQty}</dd>
                    </div>
                  </dl>
                </article>
              </FadeUp>
            </li>
          ))}
        </ol>
      </Container>
      <QuoteCta title="Not sure which one?" line="Send us the artwork. We'll recommend a method and tell you exactly why." />
    </>
  );
}
