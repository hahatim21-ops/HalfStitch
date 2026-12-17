import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { caseStudies, getCaseStudy } from "@/content/caseStudies";
import { PageHero, Container } from "@/components/layout/page-hero";
import { QuoteCta } from "@/components/layout/quote-cta";
import { CaseVisual } from "./case-visual";

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  return c ? { title: `${c.client}: ${c.title}`, description: c.summary } : {};
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const c = getCaseStudy(slug);
  if (!c) notFound();
  return (
    <>
      <PageHero eyebrow={`//case study · ${c.client.toLowerCase()} · placeholder`} title={c.title} intro={c.summary} />
      <Container>
        <CaseVisual c={c} />
        <div className="grid gap-12 py-20 lg:grid-cols-[1fr_2fr]">
          <dl className="grid grid-cols-3 gap-4 lg:grid-cols-1">
            {c.stats.map((s) => (
              <div key={s.label} className="border-t border-line pt-4">
                <dd className="font-display text-6xl text-accent">{s.value}</dd>
                <dt className="label text-muted">{s.label}</dt>
              </div>
            ))}
            <div className="col-span-3 border-t border-line pt-4 lg:col-span-1">
              <dt className="label text-muted">//method</dt>
              <dd className="mt-1">{c.method}</dd>
            </div>
          </dl>
          <div className="space-y-6 text-xl leading-relaxed text-fg/85">
            {c.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <Link href="/work" className="label inline-block text-accent underline underline-offset-4">
              //back to all work
            </Link>
          </div>
        </div>
      </Container>
      <QuoteCta />
    </>
  );
}
