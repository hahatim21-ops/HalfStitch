import type { Metadata } from "next";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { WhyHalfstitch } from "@/components/home/why-halfstitch";
import { HowItWorks } from "@/components/home/how-it-works";
import { InsideStudio } from "@/components/home/inside-studio";
import { stats } from "@/content/clients";
import { Counter } from "@/components/motion/counter";

export const metadata: Metadata = {
  title: "About",
  description: "A design-led custom apparel studio in Lower Parel, Mumbai. Printing, embroidery, stitching and QC under one roof.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="//about"
        title={"We make the clothes\nyour team wears."}
        intro="HALFSTITCH started with one heat press and a stubborn idea: custom merch should feel as good as the stuff people buy for themselves. Today it's presses, embroidery heads and a design team under one roof at Kamala Mills, still obsessing over the same thing."
        word="STUDIO"
      />
      <Container className="grid grid-cols-2 gap-6 pb-10 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="border-t border-line pt-5">
            <p className="font-display text-6xl text-accent sm:text-7xl">
              <Counter value={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
            </p>
            <p className="label mt-1 text-muted">{s.label} (placeholder)</p>
          </div>
        ))}
      </Container>
      <InsideStudio />
      <WhyHalfstitch />
      <HowItWorks />
      <QuoteCta title="Come say hi." line="Visit the studio, feel the fabrics, meet the people who'll make your order." />
    </>
  );
}
